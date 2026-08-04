import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Sparkles, X } from "lucide-react";
import { useSettings } from "@/store/settings";
import { useTranslation } from "@/hooks/useTranslation";

interface ProjectAdviceAppletProps {
  phases: any[];
}

export function ProjectAdviceApplet({ phases }: ProjectAdviceAppletProps) {
  const { geminiApiKey } = useSettings();
  const { t, lang } = useTranslation();
  const [advice, setAdvice] = useState<string>(t.projectPlan?.applet?.analyzing || "Analyzing your project progress...");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  
  // Ref to track the latest timeout for debouncing
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Reset advice to translated text when it mounts or language changes
    if (advice === "Analyzing your project progress..." || advice === "جاري تحليل تقدم مشروعك...") {
      setAdvice(t.projectPlan?.applet?.analyzing || "Analyzing your project progress...");
    }
    
    const fetchAdvice = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/project-advice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phases, apiKey: geminiApiKey, language: lang || "en" }),
        });
        const data = await res.json();
        if (data.advice) {
          setAdvice(data.advice);
        }
      } catch (error) {
        console.error("Failed to fetch advice", error);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce the API call by 2 seconds
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      fetchAdvice();
    }, 2000);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [phases, geminiApiKey]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 w-80 h-48 glass rounded-2xl border border-neon-blue/30 shadow-[0_0_30px_rgba(0,212,255,0.15)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-white/5 border-b border-white/10 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-neon-blue" />
                </div>
                <span className="font-bold text-sm text-gradient">{t.projectPlan?.applet?.title || "AI Project Coach"}</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-foreground/50 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-4 flex-1 flex flex-col justify-center relative">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full text-foreground/50 gap-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider">{t.projectPlan?.applet?.thinking || "Thinking"}</span>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium leading-relaxed text-foreground/90"
                >
                  <Sparkles className="w-4 h-4 text-neon-pink inline-block mr-2 mb-1" />
                  {advice}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button (visible when closed) */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-neon-blue to-neon-pink p-[2px] shadow-lg hover:shadow-neon-blue/50 transition-shadow"
        >
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center relative">
            <Bot className="w-6 h-6 text-white" />
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-background" />
          </div>
        </motion.button>
      )}
    </div>
  );
}
