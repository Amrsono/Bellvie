"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Calendar, User, DollarSign, Home, Trash2, Edit2, AlertCircle } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { useBookingsStore, Booking } from "@/store/useBookingsStore";
import { usePortfolioStore } from "@/store/usePortfolioStore";

export default function BookingsPage() {
  const { t, lang } = useTranslation();
  const { bookings, addBooking, updateBooking, deleteBooking } = useBookingsStore();
  const { properties } = usePortfolioStore();
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Booking>>({
    propertyId: "",
    guestName: "",
    checkIn: new Date().toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    status: "Confirmed",
    totalPrice: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleOpenModal = (booking?: Booking) => {
    if (booking) {
      setEditingId(booking.id);
      setFormData(booking);
    } else {
      setEditingId(null);
      setFormData({
        propertyId: properties.length > 0 ? properties[0].id : "",
        guestName: "",
        checkIn: new Date().toISOString().split('T')[0],
        checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        status: "Confirmed",
        totalPrice: 0,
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
    if (!formData.propertyId || !formData.checkIn || !formData.checkOut) return;

    if (editingId) {
      updateBooking(editingId, formData as Booking);
    } else {
      addBooking({
        ...(formData as Booking),
        id: `book-${Math.random().toString(36).substr(2, 9)}`,
      });
    }
    handleCloseModal();
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this booking?")) {
      deleteBooking(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "text-cyber-green bg-cyber-green/10 border-cyber-green/30";
      case "Pending": return "text-solar-yellow bg-solar-yellow/10 border-solar-yellow/30";
      case "Cancelled": return "text-plasma-pink bg-plasma-pink/10 border-plasma-pink/30";
      default: return "text-foreground/70 bg-white/5 border-white/10";
    }
  };

  const getPropertyName = (id: string) => {
    return properties.find(p => p.id === id)?.title || "Unknown Property";
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gradient">{t.bookings.title}</h1>
          <p className="text-foreground/70">{t.bookings.subtitle}</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center text-black bg-neon-blue hover:bg-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all px-6 py-3 rounded-lg text-sm font-bold tracking-widest uppercase"
        >
          <Plus className={`w-4 h-4 ${lang === 'ar' ? 'ml-2' : 'mr-2'}`} />
          {t.bookings.addBooking}
        </button>
      </div>

      {properties.length === 0 && (
        <div className="mb-8 p-4 glass border-solar-yellow/50 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-solar-yellow shrink-0 mt-0.5" />
          <p className="text-sm text-foreground/80">
            You don't have any properties yet. Head over to the Main Page to add properties to your portfolio before creating bookings.
          </p>
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="glass border-dashed border-2 border-white/10 rounded-2xl h-64 flex flex-col items-center justify-center text-center p-6">
          <Calendar className="w-12 h-12 text-foreground/30 mb-4" />
          <p className="text-foreground/50 font-mono text-sm uppercase tracking-widest">
            {t.bookings.noBookings}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.sort((a, b) => new Date(a.checkIn).getTime() - new Date(b.checkIn).getTime()).map((booking, i) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 border border-white/5 hover:border-neon-blue/30 transition-all hover-lift relative group"
            >
              <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenModal(booking)} className="p-2 bg-black/60 hover:bg-neon-blue hover:text-black text-neon-blue rounded-full transition-colors border border-neon-blue/30">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={(e) => handleDelete(booking.id, e)} className="p-2 bg-black/60 hover:bg-plasma-pink hover:text-black text-plasma-pink rounded-full transition-colors border border-plasma-pink/30">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <Home className="w-5 h-5 text-neon-blue" />
                <h3 className="text-lg font-bold truncate pr-16">{getPropertyName(booking.propertyId)}</h3>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-foreground/70">
                    <User className="w-4 h-4 mr-2" />
                    <span>{booking.guestName}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(booking.status)}`}>
                    {booking.status === 'Confirmed' ? t.bookings.confirmed : booking.status === 'Pending' ? t.bookings.pending : t.bookings.cancelled}
                  </span>
                </div>
                <div className="flex items-center text-sm text-foreground/70">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(booking.checkIn).toLocaleDateString()} &rarr; {new Date(booking.checkOut).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.totalPrice}</span>
                <span className="font-mono font-bold text-cyber-green">
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(booking.totalPrice)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Booking Modal */}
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
                <h3 className="text-xl font-bold font-mono">{editingId ? t.bookings.addBooking : t.bookings.addBooking}</h3>
                <button onClick={handleCloseModal} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-5 text-left">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.property}</label>
                  <select
                    value={formData.propertyId}
                    onChange={(e) => setFormData({...formData, propertyId: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                    required
                  >
                    <option value="" disabled>{t.bookings.selectProperty}</option>
                    {properties.map(p => (
                      <option key={p.id} value={p.id} className="bg-background">{p.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.guestName}</label>
                  <input
                    type="text"
                    value={formData.guestName}
                    onChange={(e) => setFormData({...formData, guestName: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.checkIn}</label>
                    <input
                      type="date"
                      value={formData.checkIn}
                      onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm [color-scheme:dark]"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.checkOut}</label>
                    <input
                      type="date"
                      value={formData.checkOut}
                      onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm [color-scheme:dark]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.status}</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                    >
                      <option value="Confirmed" className="bg-background">{t.bookings.confirmed}</option>
                      <option value="Pending" className="bg-background">{t.bookings.pending}</option>
                      <option value="Cancelled" className="bg-background">{t.bookings.cancelled}</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">{t.bookings.totalPrice}</label>
                    <input
                      type="number"
                      value={formData.totalPrice}
                      onChange={(e) => setFormData({...formData, totalPrice: Number(e.target.value)})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      required
                      min="0"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                  <button type="button" onClick={handleCloseModal} className="px-5 py-2.5 rounded-lg text-sm font-bold text-foreground/70 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-wider">
                    {t.bookings.cancel}
                  </button>
                  <button type="submit" className="px-5 py-2.5 bg-neon-blue text-black rounded-lg text-sm font-bold hover:bg-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all uppercase tracking-wider">
                    {t.bookings.saveBooking}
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
