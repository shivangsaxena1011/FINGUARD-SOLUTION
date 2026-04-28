import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldAlert, 
  History, 
  Bell, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  FileText,
  Search
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

const mockComplaints = [
  { id: "CMP-4421", type: "UPI Fraud", amount: "₹12,500", status: "Investigating", date: "2026-04-05" },
  { id: "CMP-3902", type: "Phishing", amount: "₹4,200", status: "Resolved", date: "2026-03-28" },
];

export default function UserDashboard() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome, {user?.name}</h1>
          <p className="text-sm text-slate-500 font-medium">Citizen Portal • National Fraud Prevention System</p>
        </div>
        <div className="flex gap-3">
          <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Complaint Submission */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" /> Submit New Fraud Complaint
              </h3>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Secure Form</span>
            </div>
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transaction ID</label>
                    <input required type="text" placeholder="TXN-XXXXXXXX" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Amount (INR)</label>
                    <input required type="number" placeholder="0.00" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Time of Incident</label>
                    <input required type="datetime-local" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fraud Category</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none">
                      <option>UPI Fraud</option>
                      <option>Phishing / Link Scam</option>
                      <option>Card Fraud</option>
                      <option>Identity Theft</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description of Incident</label>
                  <textarea rows={4} placeholder="Describe how the fraud occurred..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <p className="text-xs text-slate-400 max-w-xs">
                    By submitting, you confirm that the information provided is accurate to the best of your knowledge.
                  </p>
                  <button 
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Complaint"} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </section>

          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 p-4 rounded-2xl flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-green-900 text-sm">Complaint Submitted Successfully</p>
                <p className="text-green-700 text-xs">Your case ID is CMP-9921. An official will review it shortly.</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Status & History */}
        <div className="space-y-8">
          <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" /> Complaint Status
            </h3>
            <div className="space-y-4">
              {mockComplaints.map((complaint, i) => (
                <div key={i} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 group hover:border-blue-200 transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-900">{complaint.id}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                      complaint.status === "Investigating" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                    )}>{complaint.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-500 font-medium">{complaint.type}</span>
                    <span className="font-bold text-slate-900">{complaint.amount}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">Filed on {complaint.date}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2.5 text-blue-600 font-bold text-xs hover:bg-blue-50 rounded-lg transition-colors">
              View All Complaints
            </button>
          </section>

          <section className="bg-slate-900 rounded-3xl p-8 text-white">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-blue-400" /> Security Alerts
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold mb-1">New Login Detected</p>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    A new login was detected from a Chrome browser on Windows.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <p className="text-xs font-bold mb-1">Security Tip</p>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Never share your UPI PIN or OTP with anyone claiming to be from your bank.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
