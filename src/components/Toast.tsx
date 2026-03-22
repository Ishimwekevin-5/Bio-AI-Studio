import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react";

export type ToastType = "success" | "error" | "info" | "warning";

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

export const Toast = ({ message, type, onClose }: ToastProps) => {
  const icons = {
    success: <CheckCircle className="text-emerald-400" size={20} />,
    error: <AlertCircle className="text-rose-400" size={20} />,
    info: <Info className="text-blue-400" size={20} />,
    warning: <AlertTriangle className="text-amber-400" size={20} />,
  };

  const colors = {
    success: "border-emerald-500/20 bg-emerald-500/10",
    error: "border-rose-500/20 bg-rose-500/10",
    info: "border-blue-500/20 bg-blue-500/10",
    warning: "border-amber-500/20 bg-amber-500/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className={`fixed bottom-8 right-8 z-[100] flex items-center gap-4 p-4 glass rounded-2xl border ${colors[type]} min-w-[300px] max-w-md shadow-2xl`}
    >
      <div className="shrink-0">{icons[type]}</div>
      <div className="flex-1 text-sm font-medium text-neutral-200">{message}</div>
      <button
        onClick={onClose}
        className="p-1 hover:bg-white/10 rounded-lg transition-colors text-neutral-500 hover:text-white"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
};

export const useToast = () => {
  const [toast, setToast] = React.useState<{ message: string; type: ToastType } | null>(null);

  const showToast = (message: string, type: ToastType = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  return { toast, showToast, hideToast: () => setToast(null) };
};
