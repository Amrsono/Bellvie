"use client";

import { motion } from "framer-motion";
import { DollarSign, Home, Users, CheckCircle } from "lucide-react";

export function DashboardSection() {
  const stats = [
    { label: "Total Budget", value: "$1.5M", icon: DollarSign, color: "text-cyber-green" },
    { label: "Properties", value: "10 Flats", icon: Home, color: "text-neon-blue" },
    { label: "Occupancy Rate", value: "0%", icon: Users, color: "text-plasma-pink" },
    { label: "Tasks Done", value: "12/50", icon: CheckCircle, color: "text-quantum-purple" },
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h2 className="text-3xl font-bold">Project Overview</h2>
          <button className="px-6 py-2 glass rounded-lg text-sm hover-lift text-neon-blue font-bold">
            Generate Report
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 rounded-xl flex items-center justify-between hover:neon-glow-blue transition-all"
            >
              <div>
                <p className="text-foreground/50 text-sm mb-1 uppercase tracking-wider font-bold">{stat.label}</p>
                <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart placeholder */}
          <div className="glass p-6 rounded-xl lg:col-span-2 hover:border-white/20 transition-all">
            <h3 className="text-xl font-bold mb-6 text-foreground/80">Expenses vs Target Tracker</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {/* Fake bars */}
              {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                <div key={i} className="w-full bg-white/5 rounded-t-sm relative group hover:bg-white/10 transition-colors">
                  <div 
                    className="absolute bottom-0 w-full bg-gradient-to-t from-neon-blue to-quantum-purple rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity" 
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-foreground/50 uppercase tracking-widest font-bold">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="glass p-6 rounded-xl hover:border-white/20 transition-all">
            <h3 className="text-xl font-bold mb-6 text-foreground/80">Recent Activity</h3>
            <div className="space-y-6 relative">
              {/* Timeline line */}
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-white/10"></div>
              
              {[
                { title: "Building scouted in Sheikh Zayed", time: "2 hrs ago", color: "bg-neon-blue", shadow: "shadow-[0_0_10px_var(--neon-blue)]" },
                { title: "Meeting with interior designer", time: "5 hrs ago", color: "bg-plasma-pink", shadow: "shadow-[0_0_10px_var(--plasma-pink)]" },
                { title: "Budget updated for Q3", time: "1 day ago", color: "bg-quantum-purple", shadow: "shadow-[0_0_10px_var(--quantum-purple)]" },
                { title: "AI Analysis Generated", time: "2 days ago", color: "bg-cyber-green", shadow: "shadow-[0_0_10px_var(--cyber-green)]" },
              ].map((activity, i) => (
                <div key={i} className="flex space-x-4 items-start relative z-10">
                  <div className={`w-3 h-3 mt-1.5 rounded-full ${activity.color} ${activity.shadow}`}></div>
                  <div>
                    <p className="font-bold text-sm text-foreground">{activity.title}</p>
                    <p className="text-xs text-foreground/50">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
