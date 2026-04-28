import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Lock,
  Unlock,
  History,
  FileText,
  ShieldCheck
} from "lucide-react";
import { cn } from "../lib/utils";

const mockComplaints = [
  { id: "CMP-9021", type: "UPI Fraud", amount: "₹45,000", time: "2 mins ago", status: "High Risk", bank: "HDFC" },
  { id: "CMP-9020", type: "Phishing", amount: "₹1,20,000", time: "15 mins ago", status: "Freezing", bank: "SBI" },
  { id: "CMP-9019", type: "Identity Theft", amount: "₹12,500", time: "1 hour ago", status: "Investigating", bank: "ICICI" },
  { id: "CMP-9018", type: "Card Cloning", amount: "₹8,000", time: "3 hours ago", status: "Resolved", bank: "Axis" },
];

export default function Dashboard() {
  const [isFreezing, setIsFreezing] = useState(false);
  const [freezeStep, setFreezeStep] = useState(0);

  const handleFreeze = () => {
    setIsFreezing(true);
    setFreezeStep(1);
    setTimeout(() => setFreezeStep(2), 1500);
    setTimeout(() => setFreezeStep(3), 3000);
    setTimeout(() => {
      setIsFreezing(false);
      setFreezeStep(0);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Unified Complaint Dashboard</h1>
          <p className="text-sm text-slate-500 font-medium">National Fraud Reporting & Response Center</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <History className="w-4 h-4" /> Export Logs
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
            <FileText className="w-4 h-4" /> New Investigation
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Complaint Portal & AI Detection */}
        <div className="lg:col-span-2 space-y-6">
          {/* Complaint Portal */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-blue-600" /> Real-Time Complaint Portal
              </h3>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Live Feed</span>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transaction ID</label>
                  <input type="text" placeholder="TXN-00000000" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Amount (INR)</label>
                  <input type="number" placeholder="0.00" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Account Number</label>
                  <input type="text" placeholder="XXXX-XXXX-XXXX" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bank Name</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none">
                    <option>Select Bank</option>
                    <option>SBI</option>
                    <option>HDFC</option>
                    <option>ICICI</option>
                    <option>Axis</option>
                  </select>
                </div>
              </div>
              <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
                Submit for AI Analysis
              </button>
            </div>
          </section>

          {/* AI Fraud Detection Panel */}
          <section className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 text-red-400 rounded-full border border-red-500/30">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-widest">High Risk Detected</span>
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Activity className="w-6 h-6 text-blue-400" /> AI Pattern Analysis
              </h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Risk Score</p>
                  <div className="relative w-32 h-32 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="364" strokeDashoffset="36" className="text-red-500 transition-all duration-1000" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black">92</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Critical</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Behavioral Anomalies</p>
                  <div className="space-y-3">
                    {[
                      "Rapid multi-node fund splitting detected",
                      "IP address mismatch with registered device",
                      "Unusual transaction velocity (12/min)",
                      "Known mule account destination identified"
                    ].map((anomaly, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-sm text-slate-300">{anomaly}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Action</p>
                  <p className="text-lg font-bold text-red-400">Instant Cross-Bank Account Freeze Required</p>
                </div>
                <button 
                  onClick={handleFreeze}
                  disabled={isFreezing}
                  className={cn(
                    "px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2",
                    isFreezing ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/40"
                  )}
                >
                  {isFreezing ? "Executing..." : "Execute Global Freeze"} <Lock className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Freeze Animation Overlay */}
            <AnimatePresence>
              {isFreezing && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-900/95 z-20 flex flex-col items-center justify-center p-12 text-center"
                >
                  <div className="relative mb-8">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-24 h-24 rounded-full border-4 border-blue-500 flex items-center justify-center"
                    >
                      {freezeStep < 3 ? <Lock className="w-10 h-10 text-blue-500" /> : <ShieldCheck className="w-10 h-10 text-green-500" />}
                    </motion.div>
                    <div className="absolute -inset-4 border border-blue-500/20 rounded-full animate-ping" />
                  </div>
                  
                  <h4 className="text-2xl font-bold mb-2">
                    {freezeStep === 1 && "Authenticating RBI Node..."}
                    {freezeStep === 2 && "Broadcasting Freeze Command..."}
                    {freezeStep === 3 && "Global Freeze Successful"}
                  </h4>
                  <p className="text-slate-400 max-w-xs mx-auto">
                    {freezeStep === 1 && "Verifying security credentials with central bank authority."}
                    {freezeStep === 2 && "Locking 4 accounts across SBI, HDFC, and ICICI networks."}
                    {freezeStep === 3 && "All funds secured. Transaction chain halted in 1.2 seconds."}
                  </p>
                  
                  <div className="mt-8 w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(freezeStep / 3) * 100}%` }}
                      className="h-full bg-blue-500"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Right Column: Unified Bank Dashboard & Recent Complaints */}
        <div className="space-y-6">
          {/* Unified Bank Dashboard */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <History className="w-5 h-5 text-blue-600" /> Bank Node Status
            </h3>
            <div className="space-y-4">
              {[
                { name: "State Bank of India", status: "Active", frozen: 142, color: "blue" },
                { name: "HDFC Bank", status: "Active", frozen: 89, color: "indigo" },
                { name: "ICICI Bank", status: "Active", frozen: 67, color: "cyan" },
                { name: "Axis Bank", status: "Warning", frozen: 45, color: "amber" }
              ].map((bank, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-slate-700">{bank.name}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                      bank.status === "Active" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    )}>{bank.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Frozen Accounts</span>
                    <span className="font-bold text-slate-900">{bank.frozen}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Complaints Feed */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Recent Complaints</h3>
              <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
            </div>
            <div className="divide-y divide-slate-100">
              {mockComplaints.map((complaint, i) => (
                <div key={i} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900">{complaint.id}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                      complaint.status === "High Risk" ? "bg-red-100 text-red-700" : 
                      complaint.status === "Freezing" ? "bg-blue-100 text-blue-700" :
                      complaint.status === "Resolved" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-700"
                    )}>{complaint.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-500">{complaint.type}</span>
                    <span className="font-bold text-slate-900">{complaint.amount}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{complaint.bank} Node</span>
                    <span>{complaint.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Activity({ className }: { className?: string }) {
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
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
