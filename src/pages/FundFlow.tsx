import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { motion } from "motion/react";
import { 
  Network, 
  ArrowRight, 
  Search, 
  Filter, 
  ShieldCheck, 
  AlertCircle,
  Zap,
  Database,
  Link as LinkIcon
} from "lucide-react";
import { cn } from "../lib/utils";

interface Node extends d3.SimulationNodeDatum {
  id: string;
  type: "victim" | "mule" | "bank" | "destination";
  label: string;
  bank: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
  amount: string;
}

const initialNodes: Node[] = [
  { id: "V1", type: "victim", label: "Victim Account", bank: "HDFC" },
  { id: "M1", type: "mule", label: "Mule A", bank: "SBI" },
  { id: "M2", type: "mule", label: "Mule B1", bank: "ICICI" },
  { id: "M3", type: "mule", label: "Mule B2", bank: "Axis" },
  { id: "D1", type: "destination", label: "Final Destination", bank: "International" },
  { id: "RBI", type: "bank", label: "RBI Central Node", bank: "RBI" },
];

const initialLinks: Link[] = [
  { source: "V1", target: "M1", value: 1, amount: "₹1,20,000" },
  { source: "M1", target: "M2", value: 1, amount: "₹60,000" },
  { source: "M1", target: "M3", value: 1, amount: "₹60,000" },
  { source: "M2", target: "D1", value: 1, amount: "₹60,000" },
  { source: "M3", target: "D1", value: 1, amount: "₹60,000" },
  { source: "RBI", target: "V1", value: 0.5, amount: "Monitoring" },
  { source: "RBI", target: "M1", value: 0.5, amount: "Monitoring" },
  { source: "RBI", target: "M2", value: 0.5, amount: "Monitoring" },
  { source: "RBI", target: "M3", value: 0.5, amount: "Monitoring" },
];

export default function FundFlow() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth;
    const height = 600;

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height]);

    svg.selectAll("*").remove();

    const simulation = d3.forceSimulation<Node>(initialNodes)
      .force("link", d3.forceLink<Node, Link>(initialLinks).id(d => d.id).distance(150))
      .force("charge", d3.forceManyBody().strength(-1000))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg.append("g")
      .attr("stroke", "#94a3b8")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(initialLinks)
      .join("line")
      .attr("stroke-width", d => Math.sqrt(d.value) * 2)
      .attr("marker-end", "url(#arrowhead)");

    // Add arrowhead marker
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#94a3b8");

    const node = svg.append("g")
      .selectAll("g")
      .data(initialNodes)
      .join("g")
      .call(d3.drag<SVGGElement, Node>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended))
      .on("click", (event, d) => setSelectedNode(d));

    node.append("circle")
      .attr("r", d => d.type === "bank" ? 30 : 20)
      .attr("fill", d => {
        if (d.type === "victim") return "#22c55e";
        if (d.type === "mule") return "#f59e0b";
        if (d.type === "destination") return "#ef4444";
        return "#3b82f6";
      })
      .attr("stroke", "#fff")
      .attr("stroke-width", 2);

    node.append("text")
      .attr("dy", 35)
      .attr("text-anchor", "middle")
      .attr("font-size", "10px")
      .attr("font-weight", "bold")
      .attr("fill", "#1e293b")
      .text(d => d.label);

    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as any).x)
        .attr("y1", d => (d.source as any).y)
        .attr("x2", d => (d.target as any).x)
        .attr("y2", d => (d.target as any).y);

      node
        .attr("transform", d => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    return () => simulation.stop();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">RBI Fund Flow Tracking System</h1>
          <p className="text-sm text-slate-500 font-medium">Cross-Bank Financial Intelligence & Transaction Mapping</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Track Transaction ID..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold flex items-center gap-2">
            <Filter className="w-4 h-4" /> Advanced Filters
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Network Graph Container */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
          <div className="absolute top-6 left-6 z-10 space-y-2">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Victim Node</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Mule Account</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Final Destination</span>
            </div>
          </div>

          <div className="absolute top-6 right-6 z-10">
            <div className="bg-slate-900 text-white p-4 rounded-xl shadow-xl border border-slate-700 max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-bold uppercase tracking-widest">AI Pattern Detection</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Detected <span className="text-blue-400 font-bold">Layering Pattern</span>: Funds split across 3 banks within 45 seconds to obfuscate audit trail.
              </p>
            </div>
          </div>

          <svg ref={svgRef} className="w-full h-[600px] cursor-grab active:cursor-grabbing" />
          
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
            <div className="bg-white/90 backdrop-blur p-4 rounded-xl border border-slate-200 shadow-sm pointer-events-auto">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Active Trace</p>
              <p className="text-sm font-bold text-slate-900">TXN-8829-X01-RBI</p>
              <div className="flex gap-4 mt-2">
                <div>
                  <p className="text-[9px] text-slate-400 uppercase">Total Amount</p>
                  <p className="text-xs font-bold text-slate-700">₹1,20,000</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase">Nodes Hit</p>
                  <p className="text-xs font-bold text-slate-700">6 Banks</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 pointer-events-auto">
              <button className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50">
                <ShieldCheck className="w-5 h-5 text-green-600" />
              </button>
              <button className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Intelligence Details */}
        <div className="space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" /> Node Intelligence
            </h3>
            {selectedNode ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Selected Account</p>
                  <p className="text-lg font-bold text-slate-900">{selectedNode.label}</p>
                  <p className="text-xs text-blue-600 font-medium">{selectedNode.bank} Node</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Risk Score</span>
                    <span className="font-bold text-red-600">88/100</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Account Age</span>
                    <span className="font-bold text-slate-900">4 Days</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">KYC Status</span>
                    <span className="font-bold text-amber-600">Pending</span>
                  </div>
                </div>
                <button className="w-full py-2.5 bg-red-600 text-white rounded-lg text-sm font-bold hover:bg-red-700 transition-colors">
                  Freeze Node
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <Network className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                <p className="text-sm text-slate-500">Select a node to view detailed intelligence</p>
              </div>
            )}
          </section>

          <section className="bg-slate-900 rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <LinkIcon className="w-5 h-5 text-blue-400" /> Chain Mapping
            </h3>
            <div className="space-y-4 relative">
              <div className="absolute left-2 top-2 bottom-2 w-px bg-slate-700" />
              {[
                { bank: "HDFC", action: "Victim Debit", amount: "-₹1,20,000" },
                { bank: "SBI", action: "Mule Credit", amount: "+₹1,20,000" },
                { bank: "SBI", action: "Split Debit", amount: "-₹60,000" },
                { bank: "ICICI", action: "Mule Credit", amount: "+₹60,000" }
              ].map((step, i) => (
                <div key={i} className="relative pl-6">
                  <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase">{step.bank}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium">{step.action}</span>
                    <span className={cn(
                      "text-xs font-bold",
                      step.amount.startsWith("-") ? "text-red-400" : "text-green-400"
                    )}>{step.amount}</span>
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
