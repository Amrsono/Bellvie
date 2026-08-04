"use client";

import { useSettings } from "@/store/settings";
import { useState, useEffect } from "react";
import { Save, Key, Palette } from "lucide-react";
import { useTheme } from "next-themes";

export default function SettingsPage() {
  const { geminiApiKey, setGeminiApiKey } = useSettings();
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setApiKey(geminiApiKey);
  }, [geminiApiKey]);

  const handleSave = () => {
    setGeminiApiKey(apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!mounted) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gradient">Configuration</h1>

      <div className="grid grid-cols-1 gap-8">
        {/* API Settings */}
        <div className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-[80px] -z-10"></div>
          
          <div className="flex items-center mb-6">
            <Key className="w-6 h-6 text-neon-blue mr-3" />
            <h2 className="text-2xl font-bold">API Keys</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-foreground/70 mb-2 uppercase tracking-wide">
                Gemini API Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full bg-deep-space border border-white/20 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-neon-blue focus:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all font-mono"
              />
              <p className="text-xs text-foreground/50 mt-2">
                Required for AI property search and the Super Adviser feature.
              </p>
            </div>
            
            <button
              onClick={handleSave}
              className="flex items-center px-6 py-3 bg-neon-blue text-obsidian font-bold rounded-xl hover-lift transition-all neon-glow-blue"
            >
              <Save className="w-4 h-4 mr-2" />
              {saved ? "Saved Successfully!" : "Save Keys"}
            </button>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="glass p-8 rounded-2xl border border-white/10 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-quantum-purple/5 rounded-full blur-[80px] -z-10"></div>
           
           <div className="flex items-center mb-6">
            <Palette className="w-6 h-6 text-quantum-purple mr-3" />
            <h2 className="text-2xl font-bold">Appearance</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { id: "light", label: "Light Mode", color: "bg-white text-black" },
              { id: "dark", label: "Cyberpunk (Dark)", color: "bg-[#0a0a0f] text-white border-neon-blue border" },
              { id: "funky", label: "Funky Neon", color: "bg-[#1a0b2e] text-[#ffff00] border-[#ff007f] border" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`p-6 rounded-xl flex items-center justify-center font-bold transition-all hover-lift ${theme === t.id ? 'ring-2 ring-neon-blue shadow-[0_0_15px_rgba(0,212,255,0.3)]' : 'opacity-70 hover:opacity-100'} ${t.color}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
