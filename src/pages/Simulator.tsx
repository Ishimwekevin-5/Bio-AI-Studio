import React, { useState, useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Activity, Zap, ShieldCheck, Info, Sliders, Play, RefreshCw, Cpu, Microscope, Dna, AlertCircle } from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from "recharts";
import { ChartSkeleton } from "../components/Skeleton";
import { ToastContext } from "../App";

export default function Simulator() {
  const [searchParams] = useSearchParams();
  const target = searchParams.get("target") || "6VXX";
  const name = searchParams.get("name") || "SARS-CoV-2 Spike Protein";

  const [immuneStrength, setImmuneStrength] = useState(5);
  const [exposureLevel, setExposureLevel] = useState(5);
  const [simulationData, setSimulationData] = useState<any[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toast = useContext(ToastContext);

  const runSimulation = async () => {
    setLoading(true);
    setIsSimulating(true);
    setError(null);
    
    // Persist parameters for AI Tutor context
    localStorage.setItem("sim_params", JSON.stringify({ immuneStrength, exposureLevel, targetName: name }));

    try {
      const res = await fetch("/api/simulation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ immuneStrength, exposureLevel })
      });
      if (!res.ok) throw new Error("Simulation failed. Please check your parameters and try again.");
      const data = await res.json();
      setSimulationData(data);
    } catch (err: any) {
      console.error(err);
      const msg = err.message || "An error occurred during the simulation.";
      setError(msg);
      toast?.showToast(msg, "error");
    } finally {
      setIsSimulating(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation();
  }, []);

  const steps = [
    { title: "mRNA Delivery", desc: "Lipid nanoparticles deliver mRNA instructions to cells.", icon: Zap, color: "text-blue-400" },
    { title: "Translation", desc: "Ribosomes read mRNA to produce target proteins.", icon: Cpu, color: "text-emerald-400" },
    { title: "Detection", desc: "Immune cells recognize the foreign proteins.", icon: Microscope, color: "text-amber-400" },
    { title: "Response", desc: "Antibodies and T-cells are produced to fight the virus.", icon: Activity, color: "text-rose-400" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Vaccine Design & Simulation</h1>
          <p className="text-neutral-400">Target: <span className="text-blue-400 font-bold">{name}</span></p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={runSimulation}
            disabled={isSimulating}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl font-bold transition-all glow-blue flex items-center gap-2"
          >
            {isSimulating ? <RefreshCw className="animate-spin" size={20} /> : <Play size={20} />}
            Run Simulation
          </button>
        </div>
      </header>

      {/* Error State */}
      {error && (
        <div className="p-6 glass border-rose-500/20 bg-rose-500/5 rounded-3xl flex items-center gap-4">
          <AlertCircle className="text-rose-400 shrink-0" size={24} />
          <div className="flex-1">
            <p className="font-bold text-rose-400">Simulation Error</p>
            <p className="text-neutral-400 text-sm">{error}</p>
          </div>
          <button 
            onClick={runSimulation}
            className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 rounded-xl text-sm font-bold transition-all"
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Controls & Design */}
        <div className="space-y-6">
          {/* Design Card */}
          <div className="p-6 glass rounded-3xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Dna className="text-blue-400" size={20} />
              mRNA Instruction Design
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">Instruction Set (Conceptual)</p>
                <div className="flex flex-wrap gap-1">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className={`w-8 h-4 rounded-sm ${i % 3 === 0 ? "bg-blue-500/40" : i % 3 === 1 ? "bg-emerald-500/40" : "bg-amber-500/40"}`} />
                  ))}
                  <div className="w-8 h-4 bg-rose-500/40 rounded-sm" />
                </div>
                <p className="text-[10px] text-neutral-600 italic">No real genetic sequences are generated here.</p>
              </div>
              <p className="text-sm text-neutral-400">
                The mRNA is designed to encode the <span className="text-white font-bold">{name}</span> structure, 
                allowing cells to produce it safely without the actual virus.
              </p>
            </div>
          </div>

          {/* Simulation Controls */}
          <div className="p-6 glass rounded-3xl space-y-8">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Sliders className="text-emerald-400" size={20} />
              Simulation Parameters
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Immune System Strength</span>
                  <span className="text-emerald-400 font-bold">{immuneStrength}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" value={immuneStrength}
                  onChange={(e) => setImmuneStrength(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Exposure Level</span>
                  <span className="text-blue-400 font-bold">{exposureLevel}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" value={exposureLevel}
                  onChange={(e) => setExposureLevel(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timeline Graph */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ChartSkeleton />
              </motion.div>
            ) : (
              <motion.div 
                key="chart"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 glass rounded-3xl space-y-6 h-[400px] flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Activity className="text-rose-400" size={20} />
                    Immune Response Timeline
                  </h3>
                  <div className="flex gap-4 text-xs font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2 text-blue-400">
                      <div className="w-3 h-3 bg-blue-400 rounded-full" /> Antibodies
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <div className="w-3 h-3 bg-emerald-400 rounded-full" /> T-Cells
                    </div>
                    <div className="flex items-center gap-2 text-rose-400">
                      <div className="w-3 h-3 bg-rose-400 rounded-full" /> Viral Load
                    </div>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={simulationData}>
                      <defs>
                        <linearGradient id="colorAntibodies" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorTCells" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#34d399" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="day" stroke="#ffffff40" tick={{ fontSize: 12 }} label={{ value: 'Days Post-Vaccination', position: 'insideBottom', offset: -5, fill: '#ffffff40', fontSize: 10 }} />
                      <YAxis stroke="#ffffff40" tick={{ fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#171717', border: '1px solid #ffffff20', borderRadius: '12px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="antibodies" stroke="#60a5fa" fillOpacity={1} fill="url(#colorAntibodies)" strokeWidth={3} />
                      <Area type="monotone" dataKey="tCells" stroke="#34d399" fillOpacity={1} fill="url(#colorTCells)" strokeWidth={3} />
                      <Line type="monotone" dataKey="viralLoad" stroke="#fb7185" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step-by-Step Flow */}
          <div className="grid md:grid-cols-4 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 glass rounded-2xl space-y-2 border-white/5 hover:border-white/20 transition-all"
              >
                <div className={`p-2 w-fit rounded-lg bg-white/5 ${step.color}`}>
                  <step.icon size={18} />
                </div>
                <h4 className="font-bold text-sm">{step.title}</h4>
                <p className="text-[10px] text-neutral-500 leading-tight">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Educational Footer */}
      <div className="p-6 glass rounded-3xl flex items-start gap-4 bg-blue-500/5 border-blue-500/20">
        <Info className="text-blue-400 shrink-0 mt-1" size={24} />
        <div className="space-y-2">
          <h3 className="font-bold text-blue-400">Science Insight</h3>
          <p className="text-sm text-neutral-400 leading-relaxed">
            In a real mRNA vaccine, the instruction set is delivered via lipid nanoparticles. 
            Once inside the cell, the body's own machinery (ribosomes) reads the mRNA to produce the target protein. 
            The immune system then identifies these proteins as foreign, triggering the production of antibodies 
            and T-cells without ever being exposed to the actual virus.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
