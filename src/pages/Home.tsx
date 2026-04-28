import { motion } from "motion/react";
import { 
  ShieldAlert, 
  Network, 
  Smartphone, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  ShieldCheck,
  Activity,
  PlayCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const data = [
  { name: "08:00", cases: 45, recovered: 32 },
  { name: "10:00", cases: 52, recovered: 41 },
  { name: "12:00", cases: 38, recovered: 35 },
  { name: "14:00", cases: 65, recovered: 58 },
  { name: "16:00", cases: 48, recovered: 42 },
  { name: "18:00", cases: 35, recovered: 30 },
];

export default function Home() {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0F172A] rounded-3xl p-12 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Activity className="w-full h-full text-blue-500" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/30">
              National Security Protocol Active
            </span>
            <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              AI-Powered National <br />
              <span className="text-blue-400">Fraud Prevention</span> & Intelligence
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Real-time fraud detection, prevention, and recovery across banks, telecom, and financial institutions. 
              Integrated with RBI protocols for instant fund flow tracking and account freezing.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/dashboard" 
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-900/40"
              >
                View Live Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/architecture" 
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all border border-slate-700"
              >
                System Architecture
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Modules */}
      <section className="grid md:grid-cols-3 gap-6">
        {[
          { 
            icon: ShieldAlert, 
            title: "Unified Complaint Dashboard", 
            desc: "Centralized portal for cross-bank fraud reporting and instant account freezing.",
            color: "blue",
            link: "/dashboard"
          },
          { 
            icon: Network, 
            title: "RBI Fund Flow Tracking", 
            desc: "Real-time mapping of transaction chains across multiple banking nodes.",
            color: "indigo",
            link: "/fund-flow"
          },
          { 
            icon: Smartphone, 
            title: "Early Warning System", 
            desc: "Telecom integration for scam call detection and insider threat monitoring.",
            color: "cyan",
            link: "/early-warning"
          }
        ].map((module, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className={`w-14 h-14 rounded-xl bg-${module.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <module.icon className={`w-7 h-7 text-${module.color}-600`} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{module.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              {module.desc}
            </p>
            <Link to={module.link} className="text-blue-600 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
              Explore Module <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Impact Metrics & Charts */}
      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Real-time Fraud Activity</h3>
              <p className="text-sm text-slate-500">Hourly detection vs recovery metrics</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-600" />
                <span className="text-xs font-bold text-slate-600">Cases</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs font-bold text-slate-600">Recovered</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <Tooltip 
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                  cursor={{ fill: "#f8fafc" }}
                />
                <Bar dataKey="cases" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="recovered" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          {[
            { label: "Response Time", value: "Seconds", sub: "Down from 6-7 hours", icon: Clock, color: "blue" },
            { label: "Prevention Rate", value: "+84%", sub: "AI-driven detection", icon: TrendingUp, color: "green" },
            { label: "Recovery Rate", value: "72%", sub: "Cross-bank freezing", icon: ShieldCheck, color: "indigo" }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-50 flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Simulation Preview */}
      <section className="bg-slate-900 rounded-3xl p-12 text-white overflow-hidden relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Live System Simulation</h2>
            <div className="space-y-6">
              {[
                { step: "01", title: "Fraudulent Transaction Detected", desc: "AI identifies anomalous pattern in UPI transfer." },
                { step: "02", title: "Instant Account Freeze", desc: "RBI node triggers hold on sender and receiver accounts." },
                { step: "03", title: "Fund Flow Mapping", desc: "System traces money split across 4 different banks." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-blue-500 font-mono font-bold">{item.step}</span>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link 
              to="/demo" 
              className="mt-10 inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-blue-50 transition-colors"
            >
              Launch Full Simulation <PlayCircle className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="relative">
            <div className="aspect-square bg-slate-800/50 rounded-full border border-slate-700 flex items-center justify-center p-8">
              <div className="w-full h-full border border-blue-500/20 rounded-full animate-[spin_20s_linear_infinite] absolute" />
              <div className="w-3/4 h-3/4 border border-blue-500/40 rounded-full animate-[spin_15s_linear_infinite_reverse] absolute" />
              <div className="relative z-10 text-center">
                <Activity className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-pulse" />
                <p className="text-xs font-mono text-blue-400">MONITORING ACTIVE</p>
                <p className="text-2xl font-bold mt-2">1,242,093</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Transactions Scanned</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
