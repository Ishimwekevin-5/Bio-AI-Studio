import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Info, Dna, Activity, ArrowRight, Microscope, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { PathogenSkeleton, ProteinSkeleton } from "../components/Skeleton";
import { ToastContext } from "../App";

interface Protein {
  id: string;
  name: string;
  role: string;
  pdbId: string;
}

interface Pathogen {
  name: string;
  description: string;
  genomeInfo: string;
  proteins: Protein[];
}

export default function Explorer() {
  const [query, setQuery] = useState("");
  const [pathogen, setPathogen] = useState<Pathogen | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const toast = useContext(ToastContext);

  const fetchPathogen = async (q: string = "") => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/pathogen?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error("Failed to fetch pathogen data. Please check your connection or try a different search term.");
      const data = await res.json();
      setPathogen(data);
    } catch (err: any) {
      console.error(err);
      const msg = err.message || "An unexpected error occurred while fetching pathogen data.";
      setError(msg);
      toast?.showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPathogen();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchPathogen(query);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      {/* Header & Search */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Pathogen Explorer</h1>
          <p className="text-neutral-400">Search for viruses and explore their structural components.</p>
        </div>
        
        <form onSubmit={handleSearch} className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-blue-400 transition-colors" size={20} />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search (e.g., COVID-19, Influenza)"
            className="w-full pl-12 pr-4 py-3 glass rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </form>
      </header>

      {/* Error State */}
      {error && (
        <div className="p-6 glass border-rose-500/20 bg-rose-500/5 rounded-3xl flex items-center gap-4">
          <AlertCircle className="text-rose-400 shrink-0" size={24} />
          <div className="flex-1">
            <p className="font-bold text-rose-400">Error Loading Data</p>
            <p className="text-neutral-400 text-sm">{error}</p>
          </div>
          <button 
            onClick={() => fetchPathogen(query)}
            className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 rounded-xl text-sm font-bold transition-all"
          >
            Retry
          </button>
        </div>
      )}

      {/* Pathogen Info */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <PathogenSkeleton />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <ProteinSkeleton key={i} />
              ))}
            </div>
          </motion.div>
        ) : pathogen && !error ? (
          <motion.div 
            key={pathogen.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            {/* Overview Card */}
            <div className="p-8 glass rounded-3xl grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400">
                    <Microscope size={24} />
                  </div>
                  <h2 className="text-3xl font-bold">{pathogen.name}</h2>
                </div>
                <p className="text-neutral-400 text-lg leading-relaxed">{pathogen.description}</p>
                <div className="flex items-start gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <Info className="text-blue-400 shrink-0 mt-1" size={20} />
                  <div className="text-sm">
                    <p className="font-bold text-blue-400 uppercase tracking-widest mb-1">Genome Info</p>
                    <p className="text-neutral-400">{pathogen.genomeInfo}</p>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 border-blue-500/10 bg-blue-500/5">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 glow-blue animate-float">
                  <Dna size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">{pathogen.proteins.length}</h4>
                  <p className="text-neutral-500 text-sm">Identified Proteins</p>
                </div>
              </div>
            </div>

            {/* Proteins Grid */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <Activity className="text-emerald-400" size={24} />
                Structural Proteins
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pathogen.proteins.map((protein, i) => (
                  <motion.div
                    key={protein.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 glass rounded-2xl space-y-4 hover:border-emerald-500/30 transition-all group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                        <Activity size={20} />
                      </div>
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest">{protein.pdbId}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg leading-tight mb-1">{protein.name}</h4>
                      <p className="text-sm text-neutral-500 line-clamp-3">{protein.role}</p>
                    </div>
                    <Link 
                      to={`/viewer?pdb=${protein.pdbId}&name=${protein.name}`}
                      className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                    >
                      View 3D Structure <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
