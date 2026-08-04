"use client";

import Link from "next/link";
import { Globe, Mail, MessageSquare, Building } from "lucide-react";

export function Footer() {
  return (
    <footer className="glass border-t-0 border-b-0 border-x-0 border-t-white/10 mt-20 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1 flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Building className="w-8 h-8 text-quantum-purple" />
              <span className="text-xl font-bold text-gradient">Bellvie</span>
            </Link>
            <p className="text-foreground/70 text-sm">
              Your ultimate AI-powered dashboard for managing and tracking your Sheikh Zayed Airbnb real estate project.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-foreground/50 hover:text-neon-blue transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground/50 hover:text-quantum-purple transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-foreground/50 hover:text-plasma-pink transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h4 className="font-bold text-foreground">Project</h4>
            <Link href="/project-plan" className="text-sm text-foreground/70 hover:text-neon-blue transition-colors">Kanban Board</Link>
            <Link href="/finances" className="text-sm text-foreground/70 hover:text-neon-blue transition-colors">Budget Tracker</Link>
            <Link href="/ai-search" className="text-sm text-foreground/70 hover:text-neon-blue transition-colors">Property Search</Link>
          </div>

          {/* Links 2 */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h4 className="font-bold text-foreground">Resources</h4>
            <a href="#" className="text-sm text-foreground/70 hover:text-quantum-purple transition-colors">Market Reports</a>
            <a href="#" className="text-sm text-foreground/70 hover:text-quantum-purple transition-colors">Airbnb Tips</a>
            <a href="#" className="text-sm text-foreground/70 hover:text-quantum-purple transition-colors">Contractor Directory</a>
          </div>

          {/* Newsletter */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h4 className="font-bold text-foreground">Subscribe</h4>
            <p className="text-sm text-foreground/70">Get the latest market updates directly in your inbox.</p>
            <form className="flex mt-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-deep-space/50 border border-white/10 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-blue w-full"
              />
              <button 
                type="submit" 
                className="bg-neon-blue text-obsidian px-4 py-2 rounded-r-lg font-bold text-sm hover:bg-white transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-foreground/50">
          <p>© {new Date().getFullYear()} Bellvie. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
