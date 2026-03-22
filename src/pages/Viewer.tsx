import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Microscope, Info, ShieldCheck, ArrowLeft, Maximize2, Layers, Zap } from "lucide-react";

export default function Viewer() {
  const [searchParams] = useSearchParams();
  const pdbId = searchParams.get("pdb") || "6VXX";
  const name = searchParams.get("name") || "SARS-CoV-2 Spike Protein";
  const [loading, setLoading] = useState(true);

  // Molstar viewer URL
  const viewerUrl = `https://www.rcsb.org/3d-view/${pdbId}?preset=unitCell`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-8 h-full flex flex-col"
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <Link to="/explorer" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-blue-400 transition-colors mb-2">
            <ArrowLeft size={16} /> Back to Explorer
          </Link>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-xl text-emerald-400">
              <Microscope size={24} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{name} <span className="text-neutral-500 font-mono text-xl ml-2 uppercase">({pdbId})</span></h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 glass rounded-xl flex items-center gap-2 text-emerald-400 text-sm font-bold">
            <ShieldCheck size={16} />
            <span>Public PDB Data</span>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-4 gap-8 flex-1">
        {/* Viewer Area */}
        <div className="lg:col-span-3 relative glass rounded-3xl overflow-hidden min-h-[500px] lg:min-h-0 flex-1 border border-white/10 group">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/50 backdrop-blur-sm z-10">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                <p className="text-neutral-400 font-medium animate-pulse">Loading 3D Structure...</p>
              </div>
            </div>
          )}
          <iframe 
            src={viewerUrl}
            className="w-full h-full border-none"
            onLoad={() => setLoading(false)}
            title={`3D Viewer for ${pdbId}`}
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button className="p-3 glass rounded-xl hover:bg-white/10 transition-all text-white/50 hover:text-white">
              <Maximize2 size={20} />
            </button>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="p-6 glass rounded-3xl space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Info className="text-blue-400" size={20} />
              Structural Analysis
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              This 3D model shows the folded structure of the protein. Researchers use these models to identify 
              surface regions (epitopes) that the immune system can recognize.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Layers size={16} />
                  <span>Complexity</span>
                </div>
                <span className="text-sm font-bold text-blue-400">High</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-2 text-sm text-neutral-400">
                  <Zap size={16} />
                  <span>Vaccine Target</span>
                </div>
                <span className="text-sm font-bold text-emerald-400">Primary</span>
              </div>
            </div>
          </div>

          <div className="p-6 glass rounded-3xl space-y-4 border-blue-500/20 bg-blue-500/5">
            <h3 className="text-lg font-bold">Next Step: Design</h3>
            <p className="text-sm text-neutral-400">
              Once a target protein is identified, we can design mRNA instructions to teach the body how to build it.
            </p>
            <Link 
              to={`/simulator?target=${pdbId}&name=${name}`}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all glow-blue flex items-center justify-center gap-2"
            >
              Design Vaccine <Zap size={18} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
