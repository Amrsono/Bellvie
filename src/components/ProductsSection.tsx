"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const products = [
  { 
    title: "Premium Flat A", 
    size: "md:col-span-2 md:row-span-2", 
    badge: "High Yield", 
    price: "$150/night", 
    gradient: "from-[#00d4ff]/20 to-[#12121a]" 
  },
  { 
    title: "Studio B", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Budget", 
    price: "$80/night", 
    gradient: "from-[#b300ff]/20 to-[#12121a]" 
  },
  { 
    title: "Penthouse", 
    size: "md:col-span-1 md:row-span-2", 
    badge: "Luxury", 
    price: "$300/night", 
    gradient: "from-[#ffeb3b]/20 to-[#12121a]" 
  },
  { 
    title: "Flat C", 
    size: "md:col-span-1 md:row-span-1", 
    badge: "Standard", 
    price: "$100/night", 
    gradient: "from-[#00ff88]/20 to-[#12121a]" 
  },
  { 
    title: "Flat D", 
    size: "md:col-span-2 md:row-span-1", 
    badge: "Family", 
    price: "$180/night", 
    gradient: "from-[#ff00ff]/20 to-[#12121a]" 
  },
];

export function ProductsSection() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-2">Property Portfolio</h2>
            <p className="text-foreground/70">Manage your Sheikh Zayed properties.</p>
          </div>
          <button className="flex items-center text-neon-blue hover:text-white transition-colors text-sm font-bold tracking-widest uppercase">
            View All <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[250px] gap-6">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass ${product.size} rounded-2xl p-6 flex flex-col justify-between hover-lift group relative overflow-hidden bg-gradient-to-br ${product.gradient} border border-white/5 hover:border-neon-blue/30 transition-colors`}
            >
              <div className="flex justify-between items-start relative z-10">
                <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/10">
                  {product.badge}
                </span>
                <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-neon-blue transition-colors text-white border border-white/10">
                  <ArrowRight className="w-4 h-4 -rotate-45" />
                </button>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                  <Star className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                  <Star className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                  <Star className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                  <Star className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-neon-blue transition-colors">{product.title}</h3>
                <p className="text-lg text-foreground/70 font-mono">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
