import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  ShieldAlert, 
  Cpu, 
  Lock, 
  Network, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCcw,
  Activity,
  Terminal
} from "lucide-react";
import { cn } from "../lib/utils";

interface AnalysisResult {
  riskScore: number;
  riskLevel: string;
  flags: string[];
  analysis: string;
  recommendedAction: string;
}

export default function Demo() {
  const [step, setStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-9), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const runSimulation = async () => {
    setStep(1);
    setLogs([]);
    setResult(null);
    addLog("Simulation started: Fraud Event Triggered");
    
    // Step 1: User Complaint
    setTimeout(() => {
      setStep(2);
      addLog("Complaint received: TXN-8829-X01 reported by user.");
    }, 1000);

    // Step 2: AI Analysis
    setTimeout(async () => {
      setStep(3);
      setIsAnalyzing(true);
      addLog("AI Engine: Analyzing transaction patterns...");
      
      try {
        const response = await fetch("/api/analyze-fraud", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            transactionData: {
              id: "TXN-8829-X01",
              amount: 120000,
              sender: "AC-9921-SBI",
              receiver: "AC-0012-HDFC",
              timestamp: new Date().toISOString(),
              location: "Remote Node (Unknown)",
              velocity: "12 transactions/min"
            }
          })
        });
        
        const data = await response.json();
        setResult(data);
        setIsAnalyzing(false);
        addLog(`AI Analysis Complete: Risk Score ${data.riskScore} (${data.riskLevel})`);
        setStep(4);
      } catch (error) {
        console.error(error);
        setIsAnalyzing(false);
        addLog("AI Analysis Failed. Using fallback heuristics.");
        setStep(4);
      }
    }, 2500);

    // Step 3: Response
    setTimeout(() => {
      if (step === 4) {
        setStep(5);
        addLog("RBI Central Node: Broadcasting freeze command to SBI and HDFC.");
      }
    }, 6000);

    // Step 4: Final
    setTimeout(() => {
      setStep(6);
      addLog("System Status: Funds secured. Investigation case opened.");
    }, 8000);
  };

  const reset = () => {
    setStep(0);
    setResult(null);
    setLogs([]);
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Interactive System Simulation</h1>
        <p className="text-slate-500">
          Experience the sub-second response of the national fraud prevention system. 
          Trigger a simulated fraud event to see the AI and RBI nodes in action.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Simulation Stage */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden min-h-[500px] flex flex-col items-center justify-center">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:40px_40px]" />
            </div>

            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div 
                  key="start"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="text-center space-y-8"
                >
                  <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-blue-900/40 border-4 border-blue-500/30">
                    <Play className="w-10 h-10 text-white fill-current ml-1" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Ready to Simulate</h3>
                    <p className="text-slate-400 max-w-xs mx-auto">Click below to trigger a high-risk transaction event.</p>
                  </div>
                  <button 
                    onClick={runSimulation}
                    className="px-10 py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-blue-50 transition-all transform hover:scale-105"
                  >
                    START SIMULATION
                  </button>
                </motion.div>
              )}

              {step > 0 && (
                <motion.div 
                  key="active"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full max-w-xl space-y-12"
                >
                  {/* Progress Line */}
                  <div className="relative flex justify-between items-center px-4">
                    <div className="absolute left-4 right-4 h-1 bg-slate-800 top-1/2 -translate-y-1/2" />
                    <motion.div 
                      className="absolute left-4 h-1 bg-blue-500 top-1/2 -translate-y-1/2"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((step - 1) * 25, 100)}%` }}
                    />
                    {[
                      { icon: ShieldAlert, label: "Event" },
                      { icon: Cpu, label: "AI Analysis" },
                      { icon: Network, label: "RBI Node" },
                      { icon: Lock, label: "Freeze" },
                      { icon: CheckCircle2, label: "Secure" }
                    ].map((item, i) => (
                      <div key={i} className="relative z-10 flex flex-col items-center gap-2">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                          step > i ? "bg-blue-600 border-blue-500 text-white" : "bg-slate-900 border-slate-700 text-slate-600"
                        )}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-widest",
                          step > i ? "text-blue-400" : "text-slate-600"
                        )}>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Active Step Content */}
                  <div className="bg-slate-800/50 rounded-3xl border border-slate-700 p-8 min-h-[240px] flex flex-col items-center justify-center text-center">
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4 animate-bounce" />
                        <h4 className="text-xl font-bold mb-2">Fraudulent Activity Detected</h4>
                        <p className="text-slate-400">System flagged a ₹1,20,000 transaction to a known mule account.</p>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <ShieldAlert className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                        <h4 className="text-xl font-bold mb-2">Complaint Registered</h4>
                        <p className="text-slate-400">User reported unauthorized access. Case ID: CMP-8829-X.</p>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="relative w-16 h-16 mx-auto mb-6">
                          <Cpu className="w-full h-full text-blue-400 animate-pulse" />
                          <div className="absolute inset-0 border-2 border-blue-400 rounded-full animate-ping opacity-20" />
                        </div>
                        <h4 className="text-xl font-bold mb-2">AI Analyzing Patterns</h4>
                        <p className="text-slate-400">Querying Gemini Intelligence for behavioral risk assessment...</p>
                      </motion.div>
                    )}

                    {step === 4 && result && (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                        <div className="flex items-center justify-center gap-6 mb-6">
                          <div className="text-center">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Risk Score</p>
                            <p className={cn("text-4xl font-black", result.riskScore > 70 ? "text-red-500" : "text-amber-500")}>{result.riskScore}</p>
                          </div>
                          <div className="w-px h-12 bg-slate-700" />
                          <div className="text-left">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Risk Level</p>
                            <p className={cn("text-xl font-bold", result.riskScore > 70 ? "text-red-500" : "text-amber-500")}>{result.riskLevel}</p>
                          </div>
                        </div>
                        <p className="text-sm text-slate-300 max-w-md mx-auto italic">"{result.analysis}"</p>
                      </motion.div>
                    )}

                    {step === 5 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <Network className="w-12 h-12 text-cyan-400 mx-auto mb-4 animate-pulse" />
                        <h4 className="text-xl font-bold mb-2">RBI Node Coordination</h4>
                        <p className="text-slate-400">Broadcasting freeze commands to HDFC and SBI nodes.</p>
                      </motion.div>
                    )}

                    {step === 6 && (
                      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-900/40">
                          <CheckCircle2 className="w-10 h-10 text-white" />
                        </div>
                        <h4 className="text-2xl font-bold mb-2 text-green-400">Funds Secured</h4>
                        <p className="text-slate-400 mb-8">Transaction halted in 1.2 seconds. Recovery initiated.</p>
                        <button 
                          onClick={reset}
                          className="flex items-center gap-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl text-sm font-bold transition-colors mx-auto"
                        >
                          <RefreshCcw className="w-4 h-4" /> Reset Simulation
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Live Logs & Stats */}
        <div className="space-y-6">
          <section className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 overflow-hidden flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-600" /> System Logs
              </h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold text-slate-400 uppercase">Live</span>
              </div>
            </div>
            
            <div className="flex-1 bg-slate-50 rounded-2xl p-4 font-mono text-[11px] space-y-2 overflow-y-auto min-h-[300px]">
              {logs.length === 0 ? (
                <p className="text-slate-400 italic">Waiting for simulation trigger...</p>
              ) : (
                logs.map((log, i) => (
                  <motion.p 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={cn(
                      "leading-relaxed",
                      log.includes("Fraud") ? "text-red-600 font-bold" :
                      log.includes("Success") || log.includes("secured") ? "text-green-600 font-bold" :
                      log.includes("AI") ? "text-blue-600" : "text-slate-600"
                    )}
                  >
                    {log}
                  </motion.p>
                ))
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Latency</span>
                <span className="text-xs font-mono font-bold text-blue-600">42ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Nodes Active</span>
                <span className="text-xs font-mono font-bold text-slate-900">12/12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Security Level</span>
                <span className="text-xs font-mono font-bold text-red-600">MAXIMUM</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
