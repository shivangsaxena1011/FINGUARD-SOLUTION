import express, { Request, Response, NextFunction } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-for-dev";

// Mock Database
const users: any[] = [
  {
    id: "u1",
    name: "Demo Citizen",
    email: "user@demo.gov",
    passwordHash: bcrypt.hashSync("password123", 10),
    role: "USER",
    phone: "9876543210",
    aadhaar: "1234-5678-9012"
  },
  {
    id: "e1",
    name: "Demo Official",
    email: "official@rbi.gov",
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "EMPLOYEE",
    employeeId: "RBI-4421",
    bankName: "Reserve Bank of India",
    accessLevel: 5
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // --- Auth Middleware ---
  const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Access denied. No token provided." });

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      (req as any).user = decoded;
      next();
    } catch (error) {
      res.status(403).json({ error: "Invalid or expired token." });
    }
  };

  const authorizeRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
      const user = (req as any).user;
      if (!roles.includes(user.role)) {
        return res.status(403).json({ error: "Access denied. Insufficient permissions." });
      }
      next();
    };
  };

  // --- Auth Routes ---
  app.post("/api/v1/auth/login/:role", async (req, res) => {
    const { email, password } = req.body;
    const requestedRole = req.params.role.toUpperCase();

    const user = users.find(u => u.email === email && u.role === requestedRole);
    if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
      return res.status(401).json({ error: "Invalid credentials or role mismatch." });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production" });
    res.json({
      token,
      role: user.role,
      userId: user.id,
      name: user.name,
      expiresIn: "1h"
    });
  });

  app.post("/api/v1/auth/register/user", async (req, res) => {
    const { name, email, password, phone, aadhaar } = req.body;
    if (users.find(u => u.email === email)) return res.status(400).json({ error: "User already exists." });

    const newUser = {
      id: `u${users.length + 1}`,
      name,
      email,
      passwordHash: bcrypt.hashSync(password, 10),
      role: "USER",
      phone,
      aadhaar,
      createdAt: new Date()
    };
    users.push(newUser);
    res.status(201).json({ message: "Citizen registered successfully." });
  });

  app.get("/api/v1/auth/me", authenticateToken, (req, res) => {
    const user = users.find(u => u.id === (req as any).user.userId);
    if (!user) return res.status(404).json({ error: "User not found." });
    const { passwordHash, ...safeUser } = user;
    res.json(safeUser);
  });

  app.post("/api/v1/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully." });
  });

  // --- Protected API Routes ---
  app.post("/api/analyze-fraud", authenticateToken, authorizeRoles("EMPLOYEE", "ADMIN"), async (req, res) => {
    const { transactionData } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const prompt = `
        Analyze the following financial transaction for potential fraud.
        Transaction Data: ${JSON.stringify(transactionData)}
        
        Provide a JSON response with:
        1. riskScore (0-100)
        2. riskLevel (Low, Medium, High)
        3. flags (array of strings)
        4. analysis (brief explanation)
        5. recommendedAction (e.g., "Freeze Account", "Monitor", "Approve")
      `;

      const result = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });
      
      const text = result.text || "{}";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const analysisResult = jsonMatch ? JSON.parse(jsonMatch[0]) : { error: "Failed to parse AI response" };

      res.json(analysisResult);
    } catch (error) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: "Failed to analyze transaction" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
