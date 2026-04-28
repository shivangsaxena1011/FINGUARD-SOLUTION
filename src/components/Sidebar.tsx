import { NavLink, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Network, 
  Smartphone, 
  Cpu, 
  Lock, 
  PlayCircle,
  ShieldCheck,
  LogOut,
  User as UserIcon
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

const employeeNavItems = [
  { icon: LayoutDashboard, label: "Command Center", path: "/" },
  { icon: ShieldAlert, label: "Complaint Dashboard", path: "/dashboard" },
  { icon: Network, label: "RBI Fund Flow", path: "/fund-flow" },
  { icon: Smartphone, label: "Early Warning", path: "/early-warning" },
  { icon: Cpu, label: "System Architecture", path: "/architecture" },
  { icon: Lock, label: "Security & Compliance", path: "/security" },
  { icon: PlayCircle, label: "Interactive Demo", path: "/demo" },
];

const userNavItems = [
  { icon: LayoutDashboard, label: "Citizen Dashboard", path: "/user/dashboard" },
  { icon: Cpu, label: "System Architecture", path: "/architecture" },
  { icon: Lock, label: "Security & Compliance", path: "/security" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navItems = user?.role === "USER" ? userNavItems : employeeNavItems;

  return (
    <aside className="w-64 bg-[#0F172A] text-white flex flex-col border-r border-slate-800">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <ShieldCheck className="w-8 h-8 text-blue-400" />
        <span className="font-bold text-lg tracking-tight">FINGUARD AI</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              isActive 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-4">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <p className="text-xs text-slate-500 uppercase font-bold mb-2 tracking-wider">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">Operational</span>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-900/20 hover:text-red-400 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}

