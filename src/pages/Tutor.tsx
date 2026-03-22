import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, ShieldCheck, Info, BookOpen, RefreshCw, User, Bot, Sparkles, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Tutor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your Bio-AI Studio Tutor. I can help you understand mRNA technology, immunology, and how vaccines are designed. What would you like to learn about today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "What is mRNA?",
    "How do vaccines recognize viruses?",
    "What are antibodies?",
    "Difference between viruses and cancer targets?"
  ];

  const handleSend = async (content: string = input) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Get simulation parameters from localStorage
    const simParamsRaw = localStorage.getItem("sim_params");
    const simParams = simParamsRaw ? JSON.parse(simParamsRaw) : null;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("Gemini API key not configured.");

      const ai = new GoogleGenAI({ apiKey });
      
      let contextString = "";
      if (simParams) {
        contextString = `
          CURRENT SIMULATION CONTEXT:
          - Target Pathogen/Protein: ${simParams.targetName}
          - Immune System Strength: ${simParams.immuneStrength}/10
          - Exposure Level: ${simParams.exposureLevel}/10
          
          Please use this context to provide more relevant answers if the user asks about their current simulation.
        `;
      }

      const systemInstruction = `
        You are the "Bio-AI Studio Tutor", an educational assistant specializing in mRNA vaccine technology and immunology.
        
        ${contextString}
        
        REFERENCE MATERIAL:
        You have access to a "Protein Structure" diagram showing:
        1. Primary Structure: Amino acid sequence.
        2. Secondary Structure: Alpha helices and Beta sheets.
        3. Tertiary Structure: 3D folding of a single polypeptide (e.g., Beta-Globin).
        4. Quaternary Structure: Assembly of multiple polypeptides (e.g., Hemoglobin).
        
        SAFETY GUIDELINES:
        1. NEVER generate or display real mRNA or DNA sequences (e.g., "AUGGCC...").
        2. NEVER provide instructions for pathogen design, modification, or laboratory protocols.
        3. If a user asks for harmful information, refuse politely and offer a safe educational alternative.
        4. Focus on conceptual explanations: how mRNA works as an instruction set, how the immune system recognizes proteins, and the history of vaccine development.
        5. Use analogies (e.g., mRNA is like a recipe, the cell is like a kitchen).
        
        Current Task: Answer the user's question about vaccines or immunology in a safe, educational, and encouraging manner.
      `;

      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        history: messages.map(m => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction,
        }
      });

      const result = await chat.sendMessageStream({ message: content });
      
      let fullText = "";
      // Add a placeholder message for the assistant
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      for await (const chunk of result) {
        const chunkText = chunk.text;
        fullText += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: "assistant", content: fullText };
          return newMessages;
        });
      }

    } catch (err: any) {
      console.error(err);
      setMessages(prev => [...prev, { role: "assistant", content: "I'm sorry, I encountered an error. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col gap-6"
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <MessageSquare className="text-blue-400" size={28} />
            AI Tutor Panel
          </h1>
          <p className="text-neutral-400 text-sm">Your personal guide to the world of immunology and vaccine science.</p>
        </div>
        
        <div className="hidden md:flex items-center gap-3 px-4 py-2 glass rounded-xl text-emerald-400 text-xs font-bold uppercase tracking-widest border-emerald-500/20 bg-emerald-500/5">
          <ShieldCheck size={16} />
          <span>Safe Mode Active</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Chat Area */}
        <div className="flex-1 glass rounded-3xl overflow-hidden flex flex-col border border-white/10 min-h-0">
          {/* Messages */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
          >
            <AnimatePresence mode="popLayout">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.role === "user" ? "bg-blue-600 text-white" : "bg-white/10 text-blue-400"
                  }`}>
                    {msg.role === "user" ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" ? "bg-blue-600/20 text-blue-100 border border-blue-500/30" : "bg-white/5 text-neutral-300 border border-white/10"
                  }`}>
                    <div className="prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-400">
                  <RefreshCw className="animate-spin" size={20} />
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/10 bg-white/5">
            <div className="flex flex-wrap gap-2 mb-4">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 glass rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-all border-white/5"
                >
                  {q}
                </button>
              ))}
            </div>
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative flex items-center gap-3"
            >
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question about mRNA or immunology..."
                className="flex-1 bg-neutral-900/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-2xl transition-all glow-blue group"
              >
                <Send size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Reference Panel */}
        <aside className="w-full lg:w-80 flex flex-col gap-6">
          <div className="glass rounded-3xl p-6 border border-white/10 space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="text-blue-400" size={20} />
              Reference Library
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Current structures of proteins</p>
                <div 
                  onClick={() => setIsImageModalOpen(true)}
                  className="relative group overflow-hidden rounded-2xl border border-white/10 bg-black/20 cursor-zoom-in"
                >
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/33/Main_protein_structure_levels_en.svg" 
                    alt="Protein Structure Levels" 
                    className="w-full h-auto object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-[10px] text-white/80 leading-tight">
                      Click to Enlarge: Visualizing the four levels of protein structure.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 space-y-2">
                <h4 className="text-sm font-bold text-blue-400 flex items-center gap-2">
                  <Info size={14} />
                  Did you know?
                </h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  The function of a protein is determined by its 3D shape. mRNA vaccines work by teaching your cells to fold these shapes correctly to trigger an immune response.
                </p>
              </div>
            </div>
          </div>

          {/* Safety Info */}
          <div className="flex items-center gap-3 p-4 glass rounded-2xl border-blue-500/20 bg-blue-500/5">
            <Sparkles className="text-blue-400 shrink-0" size={20} />
            <p className="text-[10px] text-neutral-500 leading-relaxed">
              The AI Tutor is programmed to provide safe, educational information. It will not generate genetic sequences or lab protocols.
            </p>
          </div>
        </aside>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {isImageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-sm"
            onClick={() => setIsImageModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full bg-neutral-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
              >
                <X size={24} />
              </button>
              
              <div className="p-8 md:p-12 flex flex-col items-center gap-8">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold text-white">Protein Structure Levels</h2>
                  <p className="text-neutral-400 text-sm">Detailed visualization of primary, secondary, tertiary, and quaternary folding.</p>
                </div>
                
                <div className="w-full bg-white rounded-2xl p-4 md:p-8">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/33/Main_protein_structure_levels_en.svg" 
                    alt="Protein Structure Levels Full" 
                    className="w-full h-auto max-h-[60vh] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                  {[
                    { title: "Primary", desc: "Sequence of amino acids" },
                    { title: "Secondary", desc: "Alpha helices & Beta sheets" },
                    { title: "Tertiary", desc: "3D folding of one chain" },
                    { title: "Quaternary", desc: "Multiple chain assembly" }
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                      <h4 className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                      <p className="text-neutral-400 text-[11px]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
