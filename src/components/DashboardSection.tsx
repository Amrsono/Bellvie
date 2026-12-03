"use client";

import { motion } from "framer-motion";
import { DollarSign, Home, Users, CheckCircle } from "lucide-react";
import { useFinancesStore } from "@/store/useFinancesStore";
import { useProjectPlanStore } from "@/store/useProjectPlanStore";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { useBookingsStore } from "@/store/useBookingsStore";
import { useState, useEffect, useMemo } from "react";
import { PptExportButton } from "@/components/PptExportButton";

export function DashboardSection() {
  const [mounted, setMounted] = useState(false);
  const { transactions = [], budgets = [] } = useFinancesStore() || {};
  const { phasesData = [] } = useProjectPlanStore() || {};
  const { properties = [] } = usePortfolioStore() || {};
  const { bookings = [] } = useBookingsStore() || {};

  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute Total Budget
  const totalBudget = useMemo(() => {
    const sum = budgets.reduce((acc, b) => acc + (b?.planned || 0), 0);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(sum);
  }, [budgets]);

  // Compute Tasks
  const taskStats = useMemo(() => {
    let done = 0;
    let total = 0;
    (phasesData || []).forEach(phase => {
      (phase.tasks || []).forEach(task => {
        total++;
        if (task.status === "done" || (task.status as any) === "completed") done++;
      });
    });
    return { done, total };
  }, [phasesData]);

  // Compute Occupancy
  const occupancyStats = useMemo(() => {
    if (!properties || properties.length === 0) return { daily: 0, monthly: 0 };
    
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const propertiesOccupiedToday = new Set<string>();
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalAvailableNights = properties.length * daysInMonth;
    let totalBookedNights = 0;
    
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month, daysInMonth, 23, 59, 59);

    (bookings || []).forEach(b => {
      if (b.status !== "Confirmed") return;
      
      if (b.checkIn <= todayStr && b.checkOut > todayStr) {
        propertiesOccupiedToday.add(b.propertyId);
      }
      
      const checkInDate = new Date(b.checkIn);
      const checkOutDate = new Date(b.checkOut);
      
      const overlapStart = checkInDate < monthStart ? monthStart : checkInDate;
      const overlapEnd = checkOutDate > monthEnd ? monthEnd : checkOutDate;
      
      if (overlapStart < overlapEnd) {
        const nights = Math.ceil((overlapEnd.getTime() - overlapStart.getTime()) / (1000 * 60 * 60 * 24));
        totalBookedNights += nights;
      }
    });
    
    const daily = Math.round((propertiesOccupiedToday.size / properties.length) * 100);
    const monthly = Math.round((totalBookedNights / totalAvailableNights) * 100);
    
    return { daily, monthly };
  }, [bookings, properties]);

  // Format Chart Data (Last 7 Months Expenses)
  const chartData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]; // Static for UI consistency or dynamic
    // Let's use a dynamic sliding window of the last 7 months that have data, or just the last 7 calendar months
    const today = new Date();
    const last7Months = Array.from({length: 7}).map((_, i) => {
      const d = new Date(today.getFullYear(), today.getMonth() - 6 + i, 1);
      return d.toLocaleString('default', { month: 'short' });
    });

    const expenseMap: Record<string, number> = {};
    last7Months.forEach(m => expenseMap[m] = 0);

    transactions.forEach(t => {
      if (t.type === "Expense" && t.date) {
        const monthStr = new Date(t.date).toLocaleString('default', { month: 'short' });
        if (expenseMap[monthStr] !== undefined) {
          expenseMap[monthStr] += t.amount;
        }
      }
    });

    const maxExpense = Math.max(...Object.values(expenseMap), 1); // prevent division by zero
    
    return last7Months.map(month => ({
      month,
      amount: expenseMap[month],
      heightPercentage: (expenseMap[month] / maxExpense) * 100
    }));
  }, [transactions]);

  // Format Recent Activity
  const recentActivities = useMemo(() => {
    // Map transactions to activities
    const activities = transactions
      .filter(t => t.date)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4)
      .map(t => {
        const date = new Date(t.date);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const timeStr = diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;
        
        let color = "bg-neon-blue";
        let shadow = "shadow-[0_0_10px_var(--neon-blue)]";
        if (t.type === "Expense") {
           color = "bg-plasma-pink";
           shadow = "shadow-[0_0_10px_var(--plasma-pink)]";
        } else if (t.type === "Income") {
           color = "bg-cyber-green";
           shadow = "shadow-[0_0_10px_var(--cyber-green)]";
        }

        return {
          title: `${t.type === "Income" ? "Income added" : "Expense recorded"}: ${t.category}`,
          time: timeStr,
          color,
          shadow
        };
      });

    // If no real activities, return a fallback
    if (activities.length === 0) {
      return [
        { title: "No recent activity", time: "Just now", color: "bg-white/20", shadow: "" }
      ];
    }
    return activities;
  }, [transactions]);


  const stats = [
    { label: "Total Capex Budget", value: totalBudget, icon: DollarSign, color: "text-cyber-green" },
    { label: "Planned Suites", value: `${properties.length} Suites`, icon: Home, color: "text-neon-blue" },
    { label: "Occupancy Rate", value: `${occupancyStats.daily}%`, subValue: `${occupancyStats.monthly}% this month`, icon: Users, color: "text-plasma-pink" },
    { label: "Tasks Done", value: `${taskStats.done}/${taskStats.total}`, icon: CheckCircle, color: "text-quantum-purple" },
  ];

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h2 className="text-3xl font-bold">Project Overview</h2>
          <PptExportButton title="Sheikh Zayed Land & Boutique Hotel Report" />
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
                <div className="flex flex-col">
                  <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
                  {stat.subValue && <span className="text-xs text-foreground/50 font-medium mt-1">{stat.subValue}</span>}
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart placeholder */}
          <div className="glass p-6 rounded-xl lg:col-span-2 hover:border-white/20 transition-all flex flex-col justify-between">
            <h3 className="text-xl font-bold mb-6 text-foreground/80">Expenses vs Target Tracker</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {chartData.map((data, i) => (
                <div key={i} className="w-full bg-white/5 rounded-t-sm relative group hover:bg-white/10 transition-colors h-full flex items-end">
                  <div 
                    className="w-full bg-gradient-to-t from-neon-blue to-quantum-purple rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity min-h-[4px]" 
                    style={{ height: `${data.heightPercentage}%` }}
                    title={`EGP ${data.amount}`}
                  ></div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-foreground/50 uppercase tracking-widest font-bold">
              {chartData.map((data, i) => (
                <span key={i} className="text-center w-full block">{data.month}</span>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="glass p-6 rounded-xl hover:border-white/20 transition-all">
            <h3 className="text-xl font-bold mb-6 text-foreground/80">Recent Activity</h3>
            <div className="space-y-6 relative">
              {/* Timeline line */}
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-white/10"></div>
              
              {recentActivities.map((activity, i) => (
                <div key={i} className="flex space-x-4 items-start relative z-10">
                  <div className={`w-3 h-3 mt-1.5 rounded-full shrink-0 ${activity.color} ${activity.shadow}`}></div>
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
