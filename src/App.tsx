import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { 
  Home as HomeIcon, 
  Search, 
  Activity, 
  Cpu, 
  MessageSquare, 
  ShieldCheck, 
  Menu, 
  X,
  Dna,
  Microscope,
  Zap,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Toast, useToast, type ToastType } from "./components/Toast";

// Pages (will be implemented in separate files or as components here)
import Home from "./pages/Home";
import Explorer from "./pages/Explorer";
import Viewer from "./pages/Viewer";
import Simulator from "./pages/Simulator";
import Tutor from "./pages/Tutor";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (val: boolean) => void }) => {
  const location = useLocation();
  
  const navItems = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "Explorer", path: "/explorer", icon: Search },
    { name: "Protein Viewer", path: "/viewer", icon: Microscope },
    { name: "Simulator", path: "/simulator", icon: Activity },
    { name: "AI Tutor", path: "/tutor", icon: MessageSquare },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 glass border-r border-white/10 transition-transform duration-300 ease-in-out lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 bg-blue-500/20 rounded-xl glow-blue">
              <Dna className="text-blue-400" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Bio-AI Studio</h1>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                  location.pathname === item.path 
                    ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" 
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 p-3 glass rounded-xl">
              <ShieldCheck className="text-emerald-400" size={20} />
              <div className="text-xs">
                <p className="font-bold text-emerald-400 uppercase tracking-widest">Safe Mode Active</p>
                <p className="text-neutral-500">No real sequences generated</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export const ToastContext = React.createContext<{
  showToast: (message: string, type?: ToastType) => void;
} | null>(null);

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { toast, showToast, hideToast } = useToast();

  return (
    <ToastContext.Provider value={{ showToast }}>
      <Router>
        <div className="min-h-screen flex">
          <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
          
          <main className="flex-1 lg:ml-64 p-4 lg:p-8">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explorer" element={<Explorer />} />
                <Route path="/viewer" element={<Viewer />} />
                <Route path="/simulator" element={<Simulator />} />
                <Route path="/tutor" element={<Tutor />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
        
        <AnimatePresence>
          {toast && (
            <Toast 
              message={toast.message} 
              type={toast.type} 
              onClose={hideToast} 
            />
          )}
        </AnimatePresence>
      </Router>
    </ToastContext.Provider>
  );
}
