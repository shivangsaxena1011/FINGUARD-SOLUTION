import { motion } from "motion/react";
import { 
  Smartphone, 
  ShieldAlert, 
  PhoneIncoming, 
  AlertCircle, 
  UserX, 
  Eye, 
  Lock, 
  Activity,
  ShieldCheck,
  BellRing
} from "lucide-react";
import { cn } from "../lib/utils";

export default function EarlyWarning() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI-Powered Real-Time Fraud Prevention</h1>
          <p className="text-sm text-slate-500 font-medium">Telecom Integration & Insider Threat Intelligence</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-200">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Telecom Node: Active</span>
          </div>
        </div>
      </div>

      {/* Mobile UI Mockups Section */}
      <section className="grid lg:grid-cols-3 gap-8">
        {[
          {
            title: "Fraud Call Detection",
            desc: "Real-time identification of reported fraud numbers during incoming calls.",
            screen: (
              <div className="relative w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 text-white overflow-hidden">
                <div className="absolute top-12 flex flex-col items-center">
                  <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4 border-2 border-slate-700">
                    <PhoneIncoming className="w-10 h-10 text-slate-400" />
                  </div>
                  <p className="text-xl font-bold">+91 98765 43210</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Incoming Call</p>
                </div>
                
                <motion.div 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="mt-24 w-full bg-red-600 p-4 rounded-2xl border border-red-500 shadow-2xl shadow-red-900/40"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldAlert className="w-5 h-5 text-white" />
                    <span className="font-bold text-sm">FRAUD ALERT</span>
                  </div>
                  <p className="text-xs text-red-100 leading-tight">
                    This number is reported for "Electricity Bill Scam". Do not share OTP or personal details.
                  </p>
                </motion.div>
              </div>
            )
          },
          {
            title: "Smart Payment Warning",
            desc: "Risk-based warnings triggered when a user attempts a high-risk transaction.",
            screen: (
              <div className="relative w-full h-full bg-white flex flex-col p-6 text-slate-900">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg" />
                  <div className="w-8 h-8 bg-slate-100 rounded-full" />
                </div>
                <h4 className="text-lg font-bold mb-4">Send Money</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">To</p>
                    <p className="text-sm font-bold">mule_acc_99@upi</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Amount</p>
                    <p className="text-xl font-black">₹25,000</p>
                  </div>
                </div>

                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-6"
                >
                  <div className="bg-white rounded-2xl p-5 shadow-2xl border border-slate-100 text-center">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="w-6 h-6 text-amber-600" />
                    </div>
                    <h5 className="font-bold text-slate-900 mb-2">High-Risk Transaction</h5>
                    <p className="text-xs text-slate-500 mb-4">
                      The recipient account is flagged for suspicious activity. Are you sure you want to proceed?
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">Cancel</button>
                      <button className="flex-1 py-2 bg-red-600 text-white rounded-lg text-xs font-bold">Report</button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )
          },
          {
            title: "Live Scam Prevention",
            desc: "Detects if a user is on a call while making a payment (common scam pattern).",
            screen: (
              <div className="relative w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 text-white">
                <div className="w-full h-full border-2 border-red-500 rounded-3xl flex flex-col items-center justify-center p-6 animate-pulse">
                  <BellRing className="w-16 h-16 text-red-500 mb-6" />
                  <h4 className="text-2xl font-black text-center mb-2">RED ALERT</h4>
                  <p className="text-sm text-red-400 text-center font-bold uppercase tracking-widest mb-6">Active Scam Detected</p>
                  <div className="bg-red-500/20 p-4 rounded-xl border border-red-500/30 text-center">
                    <p className="text-xs font-medium">
                      User is on an <span className="text-white font-bold">Active Call</span> while attempting a <span className="text-white font-bold">UPI Payment</span>.
                    </p>
                  </div>
                  <button className="mt-8 w-full py-3 bg-red-600 rounded-xl font-bold shadow-xl shadow-red-900/40">
                    BLOCK TRANSACTION
                  </button>
                </div>
              </div>
            )
          }
        ].map((item, i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-[9/16] bg-slate-200 rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-800 overflow-hidden relative group">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-800 rounded-b-2xl z-20" />
              <div className="w-full h-full rounded-[2rem] overflow-hidden">
                {item.screen}
              </div>
            </div>
            <div className="text-center px-4">
              <h3 className="font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Insider Threat Detection Dashboard */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <UserX className="w-6 h-6 text-red-600" /> Insider Threat Detection
            </h3>
            <p className="text-sm text-slate-500">Monitoring employee access logs and behavioral anomalies</p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Sessions</p>
              <p className="text-lg font-black text-slate-900">1,242</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risk Flags</p>
              <p className="text-lg font-black text-red-600">03</p>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee ID</th>
                    <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Access Time</th>
                    <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Data Usage</th>
                    <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risk Level</th>
                    <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { id: "EMP-4421", time: "02:14 AM", usage: "4.2 GB", risk: "High", color: "red", reason: "Unusual access time" },
                    { id: "EMP-3902", time: "11:45 AM", usage: "120 MB", risk: "Low", color: "green", reason: "Normal activity" },
                    { id: "EMP-2210", time: "09:30 PM", usage: "850 MB", risk: "Medium", color: "amber", reason: "Unauthorized data export" }
                  ].map((row, i) => (
                    <tr key={i} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4 font-mono text-sm font-bold text-slate-700">{row.id}</td>
                      <td className="py-4 text-sm text-slate-500">{row.time}</td>
                      <td className="py-4 text-sm text-slate-500">{row.usage}</td>
                      <td className="py-4">
                        <span className={cn(
                          "px-2 py-1 rounded text-[10px] font-bold uppercase",
                          row.risk === "High" ? "bg-red-100 text-red-700" :
                          row.risk === "Medium" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                        )}>{row.risk}</span>
                      </td>
                      <td className="py-4">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-slate-900 rounded-2xl text-white">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" /> AI Anomaly Log
                </h4>
                <div className="space-y-4">
                  {[
                    "EMP-4421: Accessing PII data from non-standard IP.",
                    "EMP-2210: Multiple failed login attempts on RBI node.",
                    "EMP-4421: Bulk data export triggered (4.2GB)."
                  ].map((log, i) => (
                    <div key={i} className="flex gap-3 text-xs leading-relaxed">
                      <div className="w-1 h-auto bg-blue-500 rounded-full shrink-0" />
                      <p className="text-slate-400">{log}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                  <Lock className="w-5 h-5" /> Self-Learning AI
                </h4>
                <p className="text-xs text-blue-700 leading-relaxed">
                  System has updated 12 new fraud patterns based on recent telecom data from Mumbai node.
                </p>
                <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                  <span>Accuracy: 99.2%</span>
                  <span>Last Update: 12m ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
