"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  DollarSign, Wallet, CreditCard, TrendingUp, Receipt, 
  Plus, Edit2, Trash2, X, Sparkles, AlertTriangle, CheckCircle2, TrendingDown, Target
} from "lucide-react";
import { PptExportButton } from "@/components/PptExportButton";
import { 
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer 
} from "recharts";
import { useTranslation } from "@/hooks/useTranslation";
import { useFinancesStore, Transaction, AREA_FORECASTS, ProjectArea } from "@/store/useFinancesStore";

const COLORS = ['#00F0FF', '#FF0055', '#39FF14', '#B026FF', '#FFD700', '#FF8C00'];

export default function FinancesPage() {
  const { t } = useTranslation();
  const { transactions = [], setTransactions, budgets = [], setBudgets, selectedArea = "sheikh-zayed", setSelectedArea } = useFinancesStore() || {};
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Transaction>>({});
  const [editingBudgetCat, setEditingBudgetCat] = useState<string | null>(null);
  const [editingBudgetVal, setEditingBudgetVal] = useState<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);



  // Core Calculations
  const safeTransactions = Array.isArray(transactions) ? transactions : [];
  const safeBudgets = Array.isArray(budgets) ? budgets : [];

  const totalIncome = safeTransactions.filter(t => t?.type === "Income").reduce((sum, t) => sum + (t?.amount || 0), 0);
  const totalExpense = safeTransactions.filter(t => t?.type === "Expense").reduce((sum, t) => sum + (t?.amount || 0), 0);
  const totalBalance = totalIncome - totalExpense;
  const totalPlannedBudget = safeBudgets.reduce((sum, b) => sum + (b?.planned || 0), 0);
  
  // Dynamic Insights Generator (The "Brains")
  const insights = useMemo(() => {
    const generated = [];
    const expensesByCategory = safeTransactions
      .filter(t => t?.type === "Expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + (t.amount || 0);
        return acc;
      }, {} as Record<string, number>);

    // Insight 1: Budget Overruns
    for (const budget of safeBudgets) {
      if (!budget || !budget.category) continue;
      const spent = expensesByCategory[budget.category] || 0;
      if (spent > budget.planned) {
        const textStr = t.finances?.insights?.budgetOverrun || 'Warning: You have exceeded your planned budget for {category} by EGP {amount}.';
        generated.push({
          type: 'warning',
          icon: AlertTriangle,
          color: 'text-plasma-pink',
          text: textStr.replace('{category}', budget.category).replace('{amount}', (spent - budget.planned).toLocaleString())
        });
      } else if (spent > 0 && budget.planned > 0 && spent > budget.planned * 0.8) {
        const textStr2 = t.finances?.insights?.budgetNearing || 'Caution: You are nearing your budget limit for {category} ({percentage}% used).';
        generated.push({
          type: 'caution',
          icon: Target,
          color: 'text-solar-yellow',
          text: textStr2.replace('{category}', budget.category).replace('{percentage}', ((spent / budget.planned) * 100).toFixed(0))
        });
      }
    }

    // Insight 2: Cashflow Health
    if (totalExpense > totalIncome && totalIncome > 0) {
      generated.push({
        type: 'critical',
        icon: TrendingDown,
        color: 'text-plasma-pink',
        text: t.finances?.insights?.criticalCashflow || 'Critical: Your expenses currently exceed your income.'
      });
    } else if (totalIncome > totalExpense * 1.5 && totalExpense > 0) {
      generated.push({
        type: 'healthy',
        icon: TrendingUp,
        color: 'text-cyber-green',
        text: t.finances?.insights?.healthyCashflow || 'Excellent: Your cash reserve is highly healthy.'
      });
    }

    if (generated.length === 0) {
      generated.push({
        type: 'healthy',
        icon: CheckCircle2,
        color: 'text-neon-blue',
        text: t.finances?.insights?.allGood || 'All budgets are currently on track.'
      });
    }

    return generated;
  }, [safeTransactions, safeBudgets, totalExpense, totalIncome, t.finances]);

  // Chart Data Preparation
  const expensesByCategoryData = useMemo(() => {
    const data = safeTransactions
      .filter(t => t?.type === "Expense" && t?.category)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + (t.amount || 0);
        return acc;
      }, {} as Record<string, number>);
    const result = Object.entries(data).map(([name, value]) => ({ name, value }));
    return result.length > 0 ? result : [{ name: 'None', value: 1 }]; // Fallback to prevent Recharts crash on empty data
  }, [safeTransactions]);

  const monthlyCashflowData = useMemo(() => {
    const data: Record<string, { month: string, Income: number, Expense: number }> = {};
    safeTransactions.forEach(t => {
      if (!t?.date) return;
      const month = new Date(t.date).toLocaleString('default', { month: 'short' });
      if (!data[month]) data[month] = { month, Income: 0, Expense: 0 };
      if (t.type === "Income" || t.type === "Expense") {
        data[month][t.type] += (t.amount || 0);
      }
    });
    const result = Object.values(data);
    return result.length > 0 ? result : [{ month: 'N/A', Income: 0, Expense: 0 }]; // Fallback
  }, [safeTransactions]);


  // Modal Handlers
  const handleOpenModal = (trx?: Transaction) => {
    if (trx) {
      setEditingId(trx.id);
      setFormData(trx);
    } else {
      setEditingId(null);
      setFormData({
        type: "Expense",
        category: "",
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        status: "Paid"
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setTransactions(transactions.map(t => t.id === editingId ? { ...t, ...formData } as Transaction : t));
    } else {
      const newTrx: Transaction = {
        ...(formData as Transaction),
        id: `TRX-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
      };
      setTransactions([newTrx, ...transactions]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const handleSaveBudget = (category: string) => {
    setBudgets(
      safeBudgets.map((b) =>
        b.category === category ? { ...b, planned: Math.max(0, editingBudgetVal || 0) } : b
      )
    );
    setEditingBudgetCat(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP', minimumFractionDigits: 0 }).format(amount);
  };

  const getStatusTranslation = (status: string) => {
    switch(status) {
      case 'Paid': return t.finances.paid;
      case 'Cleared': return t.finances.cleared;
      case 'Pending': return t.finances.pending;
      default: return status;
    }
  };

  const getTypeTranslation = (type: string) => {
    return type === 'Income' ? t.finances.income : t.finances.expense;
  }

  if (!mounted) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gradient flex items-center gap-3">
            <Wallet className="w-8 h-8 text-neon-blue shrink-0" />
            {t.finances.title}
          </h1>
          <p className="text-foreground/70 text-lg">{t.finances.subtitle}</p>
        </div>
        <PptExportButton title="Sheikh Zayed Land & Hotel Financial Report" />
      </div>

      {/* KPI Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: t.finances.totalBalance, value: formatCurrency(totalBalance), icon: Wallet, color: "text-neon-blue" },
          { label: t.finances.totalSpent, value: formatCurrency(totalExpense), icon: CreditCard, color: "text-plasma-pink" },
          { label: t.finances.plannedBudget, value: formatCurrency(totalPlannedBudget), icon: Target, color: "text-quantum-purple" },
          { label: t.finances.budgetRemaining, value: formatCurrency(totalPlannedBudget - totalExpense), icon: DollarSign, color: "text-cyber-green" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-2xl relative overflow-hidden group border border-white/5 hover:border-white/20 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(0,240,255,0.1)]"
          >
            <div className="absolute -top-4 ltr:-right-4 rtl:-left-4 p-4 opacity-10 group-hover:opacity-30 transition-all duration-500 group-hover:scale-110">
              <stat.icon className={`w-32 h-32 ${stat.color}`} />
            </div>
            <div className="relative z-10">
              <p className="text-foreground/50 text-xs mb-1 font-bold uppercase tracking-widest">{stat.label}</p>
              <h3 className={`text-3xl font-black tracking-tight ${stat.color}`}>{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Insights Panel */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-6 mb-8 border border-neon-blue/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-transparent pointer-events-none" />
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4 relative z-10">
          <Sparkles className="w-5 h-5 text-neon-blue" />
          {t.finances.aiInsightsTitle}
        </h2>
        <div className="space-y-3 relative z-10">
          {insights.map((insight, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="flex items-start gap-3 bg-black/40 p-3 rounded-lg border border-white/5"
            >
              <insight.icon className={`w-5 h-5 mt-0.5 shrink-0 ${insight.color}`} />
              <p className="text-sm text-foreground/80 leading-relaxed font-medium">{insight.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Visual Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Expenses by Category */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-2xl border border-white/5 shadow-xl"
        >
          <h2 className="text-xl font-bold mb-6 font-mono tracking-tight text-white/90">{t.finances.expenseBreakdown}</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expensesByCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {expensesByCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value: any) => formatCurrency(Number(value))}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Cashflow Trends */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass p-6 rounded-2xl border border-white/5 shadow-xl"
        >
          <h2 className="text-xl font-bold mb-6 font-mono tracking-tight text-white/90">{t.finances.cashflowTrends}</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyCashflowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(val) => `EGP ${val/1000}k`} />
                <RechartsTooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  formatter={(value: any) => formatCurrency(Number(value))}
                />
                <Legend iconType="circle" />
                <Bar dataKey="Income" name={t.finances.income} fill="#39FF14" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Expense" name={t.finances.expense} fill="#FF0055" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Egyptian Capex & Ops Category Budgets */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="glass rounded-2xl p-6 mb-12 border border-white/5 shadow-xl"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold font-mono tracking-tight text-white/90 flex items-center gap-2">
              <Target className="w-5 h-5 text-quantum-purple" />
              {t.finances.categoryBudgets || "Capex & Operating Budgets (EGP)"}
            </h2>
            <p className="text-xs text-foreground/60 mt-1">
              {AREA_FORECASTS[selectedArea]?.landPricePerSqm} • Target ADR: {AREA_FORECASTS[selectedArea]?.targetAdrEgp}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(AREA_FORECASTS) as ProjectArea[]).map((areaKey) => {
              const area = AREA_FORECASTS[areaKey];
              const isActive = selectedArea === areaKey;
              return (
                <button
                  key={areaKey}
                  onClick={() => setSelectedArea(areaKey)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-neon-blue text-black border-neon-blue shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                      : "bg-black/40 text-foreground/70 border-white/10 hover:border-neon-blue/40 hover:text-white"
                  }`}
                >
                  {area.nameEn}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {safeBudgets.map((budget) => {
            const spent = safeTransactions
              .filter((trx) => trx.type === "Expense" && trx.category === budget.category)
              .reduce((sum, trx) => sum + (trx.amount || 0), 0);
            const pct = budget.planned > 0 ? Math.min(100, Math.round((spent / budget.planned) * 100)) : 0;
            const isOver = spent > budget.planned;
            const barColor = isOver ? "bg-plasma-pink" : pct >= 80 ? "bg-solar-yellow" : "bg-cyber-green";

            return (
              <div key={budget.category} className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-white/90 leading-snug">{budget.category}</span>
                  {editingBudgetCat === budget.category ? (
                    <div className="flex items-center gap-1 shrink-0">
                      <input
                        type="number"
                        min="0"
                        value={editingBudgetVal}
                        onChange={(e) => setEditingBudgetVal(parseFloat(e.target.value) || 0)}
                        className="w-28 bg-black/60 border border-neon-blue rounded px-2 py-1 text-xs font-mono text-white outline-none"
                      />
                      <button
                        onClick={() => handleSaveBudget(budget.category)}
                        className="px-2 py-1 bg-neon-blue text-black rounded text-xs font-bold cursor-pointer"
                      >
                        OK
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingBudgetCat(budget.category);
                        setEditingBudgetVal(budget.planned);
                      }}
                      className="text-foreground/40 hover:text-neon-blue transition-colors p-1 cursor-pointer shrink-0"
                      title="Edit planned budget"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className={isOver ? "text-plasma-pink font-bold" : "text-foreground/70"}>
                      {formatCurrency(spent)}
                    </span>
                    <span className="text-foreground/50">/ {formatCurrency(budget.planned)}</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${barColor} transition-all duration-500`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Interactive Ledger */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass rounded-2xl overflow-hidden border border-white/5 shadow-2xl"
      >
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
          <h2 className="text-2xl font-bold flex items-center gap-3 font-mono">
            <Receipt className="w-6 h-6 text-neon-blue" /> {t.finances.transactionLedger}
          </h2>
          <button 
            onClick={() => handleOpenModal()}
            className="px-5 py-2.5 bg-neon-blue/10 text-neon-blue border border-neon-blue/30 rounded-lg flex items-center gap-2 hover:bg-neon-blue/20 hover:border-neon-blue transition-all duration-300 font-bold text-sm uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" /> {t.finances.addEntry}
          </button>
        </div>
        
        <div className="overflow-x-auto rounded-lg border border-white/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-4 text-sm font-bold text-foreground/50">{t.finances.refId}</th>
                <th className="p-4 text-sm font-bold text-foreground/50">{t.finances.category}</th>
                <th className="p-4 text-sm font-bold text-foreground/50">{t.finances.date}</th>
                <th className="p-4 text-sm font-bold text-foreground/50">{t.finances.status}</th>
                <th className="p-4 text-sm font-bold text-foreground/50 text-right">{t.finances.amount}</th>
                <th className="p-4 text-sm font-bold text-foreground/50 text-center">{t.finances.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {safeTransactions.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={6} className="px-6 py-12 text-center text-foreground/40 font-mono text-sm">
                      {t.finances.noTransactions}
                    </td>
                  </motion.tr>
                ) : (
                  safeTransactions.map((trx, i) => (
                    <motion.tr
                      key={trx.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-white/5 transition-colors group"
                    >
                      <td className="p-4 font-mono text-sm text-foreground/50">{trx.id}</td>
                      <td className="p-4 font-bold text-white/90">{trx.category}</td>
                      <td className="p-4 text-sm text-foreground/70">{new Date(trx.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider inline-block ${
                          trx.status === 'Paid' ? 'bg-plasma-pink/10 text-plasma-pink border border-plasma-pink/20' :
                          trx.status === 'Cleared' ? 'bg-cyber-green/10 text-cyber-green border border-cyber-green/20' :
                          'bg-white/5 text-white/70 border border-white/10'
                        }`}>
                          {getStatusTranslation(trx.status)}
                        </span>
                      </td>
                      <td className={`p-4 rtl:text-left ltr:text-right font-mono font-bold ${
                        trx.type === 'Income' ? 'text-cyber-green' : 'text-white'
                      }`}>
                        <span dir="ltr" className="inline-block">
                          {trx.type === 'Income' ? '+' : '-'}{formatCurrency(trx.amount)}
                        </span>
                      </td>
                      <td className="p-4 rtl:text-left ltr:text-right">
                        <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleOpenModal(trx)} className="p-2 hover:bg-white/10 rounded-md text-foreground/50 hover:text-white transition-colors cursor-pointer" title="Edit">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(trx.id)} className="p-2 hover:bg-plasma-pink/10 rounded-md text-foreground/50 hover:text-plasma-pink transition-colors cursor-pointer" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Entry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={handleCloseModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-background/90 backdrop-blur-xl w-full max-w-lg rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue via-quantum-purple to-plasma-pink" />
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold font-mono">{editingId ? t.finances.editEntry : t.finances.newEntry}</h3>
                <button onClick={handleCloseModal} className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-5" dir="ltr">
                <div className="grid grid-cols-2 gap-5" dir="auto">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.finances.type}</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      required
                    >
                      <option value="Expense" className="bg-background text-white">{t.finances.expense}</option>
                      <option value="Income" className="bg-background text-white">{t.finances.income}</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.finances.status}</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      required
                    >
                      <option value="Paid" className="bg-background text-white">{t.finances.paid}</option>
                      <option value="Cleared" className="bg-background text-white">{t.finances.cleared}</option>
                      <option value="Pending" className="bg-background text-white">{t.finances.pending}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2" dir="auto">
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.finances.category}</label>
                  <input
                    type="text"
                    list="egypt-categories"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    placeholder={t.finances.categoryPlaceholder}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors placeholder:text-foreground/20 text-sm font-bold"
                    required
                  />
                  <datalist id="egypt-categories">
                    {safeBudgets.map((b) => (
                      <option key={b.category} value={b.category} />
                    ))}
                    <option value="2.5% Real Estate Tax (ضريبة التصرفات العقارية)" />
                    <option value="Steel Rebar & Cement (حديد وأسمنت)" />
                    <option value="Contractor Milestone (مستخلص مقاول)" />
                    <option value="Airbnb Suite Revenue (إيراد حجز)" />
                  </datalist>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2" dir="auto">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.finances.amountLabel}</label>
                    <div className="relative" dir="ltr">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 font-bold text-xs">EGP</span>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.amount}
                        onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value)})}
                        className="w-full bg-black/50 border border-white/10 rounded-lg p-3 pl-12 outline-none focus:border-neon-blue transition-colors font-mono font-bold text-lg"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2" dir="auto">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.finances.date}</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors [color-scheme:dark] text-sm text-left"
                      required
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-white/5 flex justify-end gap-3" dir="auto">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-6 py-2.5 rounded-lg font-bold hover:bg-white/5 transition-colors cursor-pointer text-sm"
                  >
                    {t.finances.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-neon-blue text-background rounded-lg font-bold hover:bg-neon-blue/90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] cursor-pointer text-sm"
                  >
                    {editingId ? t.finances.saveChanges : t.finances.executeEntry}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
