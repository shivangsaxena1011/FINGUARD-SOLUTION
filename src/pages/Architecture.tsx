import { motion } from "motion/react";
import { 
  User, 
  ShieldAlert, 
  Cpu, 
  Network, 
  Building2, 
  Smartphone, 
  ArrowRight, 
  Database,
  Lock,
  Globe
} from "lucide-react";

const layers = [
  {
    title: "Data Sources",
    icon: Database,
    items: ["Commercial Banks", "Telecom Providers", "User Complaints", "Police Databases"],
    color: "blue"
  },
  {
    title: "AI Analysis Layer",
    icon: Cpu,
    items: ["Behavioral Analysis", "Pattern Recognition", "Risk Scoring Engine", "Anomaly Detection"],
    color: "indigo"
  },
  {
    title: "Central Intelligence",
    icon: Globe,
    items: ["RBI Central Node", "National Fraud Registry", "Cross-Bank Ledger", "Intelligence Sharing"],
    color: "cyan"
  },
  {
    title: "Response Layer",
    icon: ShieldAlert,
    items: ["Instant Account Freeze", "Fund Recovery Engine", "Telecom Blocking", "Law Enforcement Alert"],
    color: "red"
  }
];

export default function Architecture() {
  return (
    <div className="space-y-12 pb-20">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">System Architecture & Intelligence Pipeline</h1>
        <p className="text-slate-500">
          A multi-layered, distributed architecture designed for sub-second fraud detection and global response coordination.
        </p>
      </div>

      {/* Visual Pipeline */}
      <section className="relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 hidden lg:block" />
        
        <div className="grid lg:grid-cols-4 gap-8 relative z-10">
          {layers.map((layer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6"
            >
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative group">
                <div className={`w-16 h-16 rounded-2xl bg-${layer.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <layer.icon className={`w-8 h-8 text-${layer.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{layer.title}</h3>
                <ul className="space-y-3">
                  {layer.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-${layer.color}-400`} />
                      {item}
                    </li>
                  ))}
                </ul>
                
                {i < layers.length - 1 && (
                  <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-slate-200 rounded-full hidden lg:flex items-center justify-center shadow-sm z-20">
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Detailed Flow Diagram */}
      <section className="bg-slate-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>

        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-12 text-center">End-to-End Intelligence Flow</h2>
          
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Step 1 */}
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                <User className="w-10 h-10 text-blue-400" />
              </div>
              <div className="flex-1 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
                <h4 className="font-bold mb-1">Trigger Event</h4>
                <p className="text-sm text-slate-400">User reports fraud or AI detects anomalous transaction pattern.</p>
              </div>
            </div>

            <div className="flex justify-center h-12">
              <div className="w-px h-full bg-slate-700" />
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-8 flex-row-reverse">
              <div className="w-20 h-20 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
                <Cpu className="w-10 h-10 text-indigo-400" />
              </div>
              <div className="flex-1 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 text-right">
                <h4 className="font-bold mb-1">AI Engine Analysis</h4>
                <p className="text-sm text-slate-400">Cross-references telecom data, bank history, and known fraud patterns.</p>
              </div>
            </div>

            <div className="flex justify-center h-12">
              <div className="w-px h-full bg-slate-700" />
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                <Building2 className="w-10 h-10 text-cyan-400" />
              </div>
              <div className="flex-1 p-6 bg-slate-800/50 rounded-2xl border border-slate-700">
                <h4 className="font-bold mb-1">RBI Node Coordination</h4>
                <p className="text-sm text-slate-400">Broadcasts freeze commands to all involved bank nodes simultaneously.</p>
              </div>
            </div>

            <div className="flex justify-center h-12">
              <div className="w-px h-full bg-slate-700" />
            </div>

            {/* Step 4 */}
            <div className="flex items-center gap-8 flex-row-reverse">
              <div className="w-20 h-20 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center shrink-0">
                <Lock className="w-10 h-10 text-red-400" />
              </div>
              <div className="flex-1 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 text-right">
                <h4 className="font-bold mb-1">Global Enforcement</h4>
                <p className="text-sm text-slate-400">Accounts locked, funds secured, and law enforcement notified.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Details */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Security Protocols</h3>
          <div className="space-y-4">
            {[
              { label: "Data Encryption", value: "AES-256-GCM / RSA-4096" },
              { label: "API Authentication", value: "Mutual TLS (mTLS) + OAuth 2.1" },
              { label: "Node Consensus", value: "Byzantine Fault Tolerant (BFT)" },
              { label: "Audit Logging", value: "Immutable Distributed Ledger" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-500 font-medium">{item.label}</span>
                <span className="text-sm font-mono font-bold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-6">AI Model Specifications</h3>
          <div className="space-y-4">
            {[
              { label: "Model Architecture", value: "Transformer-based Anomaly Detection" },
              { label: "Training Data", value: "10B+ Historical Transactions" },
              { label: "Inference Latency", value: "< 45ms per transaction" },
              { label: "False Positive Rate", value: "< 0.001%" }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-500 font-medium">{item.label}</span>
                <span className="text-sm font-mono font-bold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
