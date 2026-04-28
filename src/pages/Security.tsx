import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileCheck, 
  Server, 
  Database, 
  Key, 
  UserCheck,
  CheckCircle2,
  ShieldAlert
} from "lucide-react";

export default function Security() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Security & Compliance Framework</h1>
          <p className="text-sm text-slate-500 font-medium">National-Grade Data Protection & Regulatory Adherence</p>
        </div>
        <div className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-900/20">
          <ShieldCheck className="w-4 h-4" /> Certified Compliant
        </div>
      </div>

      {/* Security Pillars */}
      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: Lock,
            title: "Data Encryption",
            desc: "End-to-end encryption for all transaction data at rest and in transit using military-grade protocols.",
            details: ["AES-256-GCM", "TLS 1.3", "Hardware Security Modules (HSM)"]
          },
          {
            icon: UserCheck,
            title: "Access Control",
            desc: "Strict Role-Based Access Control (RBAC) with multi-factor authentication for all system administrators.",
            details: ["Biometric Auth", "Zero-Trust Architecture", "Just-In-Time Access"]
          },
          {
            icon: FileCheck,
            title: "Regulatory Compliance",
            desc: "Fully aligned with RBI guidelines, GDPR, and national data localization laws.",
            details: ["RBI Circular 2024/12", "DPDP Act 2023", "ISO 27001:2022"]
          }
        ].map((pillar, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
              <pillar.icon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">{pillar.title}</h3>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">{pillar.desc}</p>
            <div className="space-y-2">
              {pillar.details.map((detail, j) => (
                <div key={j} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                  {detail}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Audit Logs & Monitoring */}
      <section className="bg-slate-900 rounded-[2.5rem] p-10 text-white">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Eye className="w-7 h-7 text-blue-400" /> Real-Time Audit Monitoring
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Every system interaction is logged into an immutable distributed ledger, ensuring a complete and tamper-proof audit trail for regulatory inspections.
            </p>
            
            <div className="space-y-4">
              {[
                { label: "System Uptime", value: "99.999%", color: "green" },
                { label: "Encryption Status", value: "Active", color: "blue" },
                { label: "Unauthorized Attempts", value: "0 (Last 24h)", color: "slate" }
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <span className="text-sm font-medium text-slate-300">{stat.label}</span>
                  <span className={`text-sm font-bold text-${stat.color}-400`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 font-mono text-xs space-y-3 overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-3">
              <span className="text-slate-500 uppercase tracking-widest">Live Security Logs</span>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            <div className="space-y-2 opacity-80">
              <p className="text-blue-400">[11:57:12] <span className="text-slate-300">mTLS Handshake: Node-DEL-01 {"->"} RBI-Central</span></p>
              <p className="text-green-400">[11:57:14] <span className="text-slate-300">Auth Success: Admin_Level_5 (Shivang S.)</span></p>
              <p className="text-slate-500">[11:57:18] <span className="text-slate-300">Encrypted Payload Received: TXN_8829_X01</span></p>
              <p className="text-blue-400">[11:57:22] <span className="text-slate-300">Integrity Check: PASSED (SHA-512)</span></p>
              <p className="text-slate-500">[11:57:25] <span className="text-slate-300">Ledger Entry: 0x8829...f01a Committed</span></p>
              <p className="text-amber-400">[11:57:30] <span className="text-slate-300">API Rate Limit Check: OK (124 req/s)</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Certificates */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <h3 className="text-xl font-bold mb-8 text-center">Regulatory Certifications</h3>
        <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
              <Building2 className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">RBI Compliant</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
              <ShieldCheck className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">ISO 27001</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
              <Database className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">SOC 2 Type II</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
              <Key className="w-8 h-8 text-slate-400" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">FIPS 140-2</span>
          </div>
        </div>
      </section>
    </div>
  );
}

function Building2({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  );
}
