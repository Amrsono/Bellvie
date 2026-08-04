"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building, Lock, User, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/auth";

export function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore((state) => state.login);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await response.json();

      if (response.ok && data.success) {
        login(data.user);
      } else {
        setError(data.error || "Invalid Credentials. Access Denied.");
      }
    } catch (err) {
      setError("Connection error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-quantum-purple/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass-strong rounded-3xl p-10 border border-white/10 shadow-2xl backdrop-blur-2xl">
          <div className="flex justify-center mb-8">
            <div className="p-4 rounded-full glass bg-white/5 border border-white/10 shadow-[0_0_30px_rgba(0,212,255,0.3)]">
              <Building className="w-10 h-10 text-neon-blue" />
            </div>
          </div>
          
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-2 text-gradient neon-text-blue tracking-tight">Bellvie</h1>
            <p className="text-foreground/60 text-sm uppercase tracking-widest font-bold">Authorized Personnel Only</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2 relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50">
                <User className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                required
              />
            </div>

            <div className="space-y-2 relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-quantum-purple focus:ring-1 focus:ring-quantum-purple transition-all"
                required
              />
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm text-center font-bold bg-red-500/10 py-2 rounded-lg border border-red-500/20"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-quantum-purple text-white font-bold text-lg hover-lift hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all flex justify-center items-center relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center">
                {isLoading ? "Authenticating..." : "Initialize Session"}
                {!isLoading && <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
              </span>
            </button>
          </form>
          
          <div className="mt-8 text-center text-xs text-foreground/30 font-mono">
            SECURE CONNECTION • VER 2.4.1
          </div>
        </div>
      </motion.div>
    </div>
  );
}
