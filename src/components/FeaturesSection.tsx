"use client";

import { motion } from "framer-motion";
import { Search, ListChecks, Calculator, TrendingUp, Lightbulb, FileText } from "lucide-react";
import { useRouter } from "next/navigation";

const features = [
  {
    icon: Search,
    title: "Gemini Property Search",
    description: "Scan Google, property finder, and Dubizzle using AI to find the best potential deals matching your criteria.",
    gradient: "from-[#00d4ff] to-[#00fff5]",
    href: "/ai-search"
  },
  {
    icon: ListChecks,
    title: "Project Management",
    description: "Organize next steps from closing the deal, finishing apartments, to launching ads and securing rentals.",
    gradient: "from-[#b300ff] to-[#ff00ff]",
    href: "/project-plan"
  },
  {
    icon: Calculator,
    title: "Finances & Budget",
    description: "Keep track of expenses, bills, labor costs, and your overall rent revenue to ensure a positive ROI.",
    gradient: "from-[#00ff88] to-[#00d4ff]",
    href: "/finances"
  },
  {
    icon: Lightbulb,
    title: "AI Super Adviser",
    description: "Get smart tips on improving your hospitality, optimizing pricing, and outshining competitors in Sheikh Zayed.",
    gradient: "from-[#ffeb3b] to-[#ff9800]",
    href: "/ai-search"
  },
  {
    icon: TrendingUp,
    title: "Revenue Tracking",
    description: "Real-time insights into your Airbnb cash flow, occupancy rates, and future projections.",
    gradient: "from-[#00d4ff] to-[#b300ff]",
    href: "/finances"
  },
  {
    icon: FileText,
    title: "PPT Reports",
    description: "Instantly grab stunning PowerPoint reports to share progress with investors and stakeholders.",
    gradient: "from-[#ff00ff] to-[#ff4081]",
    href: "/project-plan"
  },
];

export function FeaturesSection() {
  const router = useRouter();

  return (
    <section className="py-24 relative z-10 bg-background/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Powered by <span className="text-gradient">Intelligence</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/70 text-lg max-w-2xl mx-auto"
          >
            Everything you need to successfully launch and manage your Airbnb empire.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => router.push(feature.href)}
              className="glass p-8 rounded-2xl hover-lift group relative overflow-hidden border border-white/5 cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="mb-6 relative">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white drop-shadow-md" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 group-hover:text-neon-blue transition-colors">{feature.title}</h3>
              <p className="text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
