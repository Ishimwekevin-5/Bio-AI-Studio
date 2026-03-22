import React from "react";
import { motion } from "motion/react";
import { Dna, Activity, ShieldCheck, Zap, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto space-y-12"
    >
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-blue-400 text-sm font-medium mb-4"
        >
          <Zap size={16} />
          <span>Educational mRNA Vaccine Simulator</span>
        </motion.div>
        
        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-white via-blue-200 to-blue-500 bg-clip-text text-transparent">
          Bio-AI Studio <br />
          <span className="text-blue-500/80">(Safe Mode)</span>
        </h1>
        
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          Explore the science of mRNA vaccines through interactive simulations. 
          Learn how pathogens are identified, proteins are visualized, and immune responses are triggered.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link to="/explorer" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all glow-blue flex items-center gap-2">
            Start Exploring <ArrowRight size={20} />
          </Link>
          <Link to="/tutor" className="px-8 py-4 glass hover:bg-white/10 text-white rounded-2xl font-bold transition-all flex items-center gap-2">
            Ask AI Tutor <BookOpen size={20} />
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Pathogen Explorer",
            desc: "Browse known viruses and their structural proteins using public datasets.",
            icon: Dna,
            color: "text-blue-400",
            bg: "bg-blue-500/10"
          },
          {
            title: "Protein Viewer",
            desc: "Visualize 3D structures of viral proteins and identify target epitopes.",
            icon: Activity,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10"
          },
          {
            title: "Immune Simulator",
            desc: "Simulate how the body responds to mRNA-encoded instructions.",
            icon: Zap,
            color: "text-amber-400",
            bg: "bg-amber-500/10"
          }
        ].map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="p-8 glass rounded-3xl space-y-4 hover:border-white/20 transition-all group"
          >
            <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform`}>
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-neutral-400 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Safety Banner */}
      <section className="p-8 glass border-emerald-500/20 rounded-3xl bg-emerald-500/5 flex flex-col md:flex-row items-center gap-6">
        <div className="p-4 bg-emerald-500/20 rounded-2xl text-emerald-400">
          <ShieldCheck size={32} />
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl font-bold text-emerald-400">Safety & Ethics First</h2>
          <p className="text-neutral-400 max-w-3xl">
            This platform is strictly for educational purposes. It does not generate real genetic sequences, 
            provide lab protocols, or enable the design of harmful biological agents. All data is conceptual 
            or derived from public, non-sensitive research.
          </p>
        </div>
      </section>

      {/* Workflow Diagram */}
      <section className="space-y-8 py-12">
        <h2 className="text-3xl font-bold text-center">How mRNA Vaccines Work</h2>
        <div className="relative grid md:grid-cols-4 gap-4">
          {[
            { step: "1. Identification", desc: "AI analyzes viral genome to find target proteins." },
            { step: "2. Instruction", desc: "mRNA code is designed to mimic the target protein." },
            { step: "3. Production", desc: "Human cells read mRNA to produce harmless proteins." },
            { step: "4. Response", desc: "Immune system learns to recognize and fight the virus." }
          ].map((item, i) => (
            <div key={i} className="relative z-10 p-6 glass rounded-2xl text-center space-y-2">
              <div className="text-blue-500 font-bold text-sm uppercase tracking-widest mb-2">Step {i+1}</div>
              <div className="font-bold text-lg">{item.step}</div>
              <div className="text-sm text-neutral-500">{item.desc}</div>
            </div>
          ))}
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 -translate-y-1/2" />
        </div>
      </section>
    </motion.div>
  );
}
