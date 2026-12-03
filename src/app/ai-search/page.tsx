"use client";

import { useState } from "react";
import { useSettings } from "@/store/settings";
import { Search, Loader2, Link as LinkIcon, Building } from "lucide-react";
import { motion } from "framer-motion";

interface AdResult {
  title: string;
  price: string;
  description: string;
  source: string;
  url: string;
}

export default function AiSearchPage() {
  const { geminiApiKey } = useSettings();
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AdResult[] | null>(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    // We now rely on the server's process.env.GEMINI_API_KEY as primary, 
    // but we can still pass the local one as a fallback for local testing.
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError("");
    setResults(null);

    try {
      const systemPrompt = `You are an expert real estate AI assistant. 
The user is looking for properties to buy in Sheikh Zayed, Egypt to convert into Airbnb flats.
Based on the following query, simulate a web search and return 3-4 highly realistic potential property listings.
Format the output EXACTLY as a JSON array of objects with keys: "title", "price", "description", "source". Do not wrap in markdown blocks, just raw JSON.`;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, apiKey: geminiApiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch from AI route");
      }

      setResults(data.results);
    } catch (err: any) {
      setError(err.message || "An error occurred during search. Please check your API key and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Gemini Land & Plot Radar</h1>
        <p className="text-foreground/70 max-w-2xl mx-auto">
          Describe the exact land plot you're looking for in Sheikh Zayed, New Zayed, October Gardens (حدائق أكتوبر), or New October (أكتوبر الجديدة). 
          Our AI will scour Egyptian real estate portals (Dubizzle/OLX, Property Finder, Aqarmap, Google) for matching plots.
        </p>
      </div>

      {/* Search Input Area */}
      <div className="glass-strong p-2 rounded-2xl mb-12 relative overflow-hidden flex flex-col md:flex-row shadow-[0_0_30px_rgba(0,212,255,0.1)]">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-quantum-purple/10 pointer-events-none"></div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Empty residential land plot 450-600 sqm in New Zayed, October Gardens, or New October, licensed for Basement + Ground + 3 floors, budget 6M-10M EGP..."
          className="w-full bg-transparent border-none focus:outline-none p-6 text-lg resize-none min-h-[120px] md:min-h-0 text-foreground placeholder:text-foreground/40"
          rows={3}
        />
        <div className="p-4 flex items-end justify-end border-t border-white/10 md:border-t-0 md:border-l">
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-4 bg-neon-blue text-obsidian rounded-xl font-bold text-lg hover-lift transition-all neon-glow-blue flex items-center justify-center disabled:opacity-50 disabled:hover:transform-none"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Scan Web
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-4 rounded-xl mb-8 text-center font-medium">
          {error}
        </div>
      )}

      {/* Results Area */}
      {results && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <div className="w-2 h-8 gradient-cyber rounded-full mr-3"></div>
            Top Matches Found
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((res, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl hover:border-neon-blue/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <Building className="w-24 h-24 text-neon-blue" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-quantum-purple/20 text-quantum-purple border border-quantum-purple/30 rounded-full text-xs font-bold uppercase tracking-wider">
                      {res.source}
                    </span>
                    <h3 className="text-2xl font-bold text-cyber-green">{res.price}</h3>
                  </div>
                  
                  <h4 className="text-xl font-bold mb-3 text-white">{res.title}</h4>
                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {res.description}
                  </p>
                  
                  <a 
                    href={res.url || "#"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-neon-blue font-bold text-sm hover:text-white transition-colors"
                  >
                    <LinkIcon className="w-4 h-4 mr-2" /> View Original Listing
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
