"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Plus, Edit2, Trash2, X, Settings, Image as ImageIcon } from "lucide-react";
import { usePortfolioStore, Property } from "@/store/usePortfolioStore";

const SIZES = [
  { label: "Small Block (1x1)", value: "md:col-span-1 md:row-span-1" },
  { label: "Tall Block (1x2)", value: "md:col-span-1 md:row-span-2" },
  { label: "Wide Block (2x1)", value: "md:col-span-2 md:row-span-1" },
  { label: "Large Block (2x2)", value: "md:col-span-2 md:row-span-2" },
];

const GRADIENTS = [
  { label: "Cyan Theme", value: "from-[#00d4ff]/20 to-[#12121a]" },
  { label: "Purple Theme", value: "from-[#b300ff]/20 to-[#12121a]" },
  { label: "Yellow Theme", value: "from-[#ffeb3b]/20 to-[#12121a]" },
  { label: "Green Theme", value: "from-[#00ff88]/20 to-[#12121a]" },
  { label: "Pink Theme", value: "from-[#ff00ff]/20 to-[#12121a]" },
  { label: "Orange Theme", value: "from-[#ff8c00]/20 to-[#12121a]" },
];

export function ProductsSection() {
  const { properties, setProperties } = usePortfolioStore();
  const [mounted, setMounted] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<Property>>({
    title: "", badge: "", price: "", size: SIZES[0].value, gradient: GRADIENTS[0].value, stars: 5
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOpenModal = (prop?: Property) => {
    if (prop) {
      setEditingId(prop.id);
      setFormData(prop);
    } else {
      setEditingId(null);
      setFormData({
        title: "", badge: "New", price: "0 EGP/night", size: SIZES[0].value, gradient: GRADIENTS[0].value, stars: 5
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setProperties(properties.map(p => p.id === editingId ? { ...p, ...formData } as Property : p));
    } else {
      const newProp: Property = {
        ...(formData as Property),
        id: `prop-${Math.random().toString(36).substr(2, 9)}`
      };
      setProperties([...properties, newProp]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this property?")) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  if (!mounted) return null;

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-2">Planned Hotel Suites</h2>
            <p className="text-foreground/70">Design and price your Sheikh Zayed Airbnb boutique hotel units.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsEditMode(!isEditMode)}
              className={`flex items-center transition-colors text-sm font-bold tracking-widest uppercase px-4 py-2 rounded-lg border ${isEditMode ? 'bg-neon-blue text-black border-neon-blue' : 'text-neon-blue hover:text-white border-neon-blue/30'}`}
            >
              <Settings className="mr-2 w-4 h-4" /> {isEditMode ? "Done Editing" : "Customize"}
            </button>
            {isEditMode && (
              <button 
                onClick={() => handleOpenModal()}
                className="flex items-center text-cyber-green border border-cyber-green/30 bg-cyber-green/10 hover:bg-cyber-green/20 transition-colors text-sm font-bold tracking-widest uppercase px-4 py-2 rounded-lg"
              >
                <Plus className="mr-2 w-4 h-4" /> Add Unit
              </button>
            )}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[250px] gap-6">
          {properties.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`glass ${product.size} rounded-2xl p-6 flex flex-col justify-between hover-lift group relative overflow-hidden bg-gradient-to-br ${product.gradient} border ${isEditMode ? 'border-neon-blue/50' : 'border-white/5 hover:border-neon-blue/30'} transition-all`}
              style={product.imageUrl ? { backgroundImage: `url(${product.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
            >
              {product.imageUrl && <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />}
              {isEditMode && (
                <div className="absolute top-2 right-2 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={(e) => { e.stopPropagation(); handleOpenModal(product); }} className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-neon-blue hover:bg-neon-blue hover:text-black border border-neon-blue/30 transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={(e) => handleDelete(product.id, e)} className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-plasma-pink hover:bg-plasma-pink hover:text-black border border-plasma-pink/30 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex justify-between items-start relative z-10">
                <span className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-white border border-white/10">
                  {product.badge}
                </span>
                {!isEditMode && (
                  <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-neon-blue transition-colors text-white border border-white/10">
                    <ArrowRight className="w-4 h-4 -rotate-45" />
                  </button>
                )}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center space-x-1 mb-2">
                  {Array.from({ length: product.stars || 5 }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-solar-yellow fill-solar-yellow" />
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-neon-blue transition-colors">{product.title}</h3>
                <p className="text-lg text-foreground/70 font-mono">{product.price}</p>
              </div>
            </motion.div>
          ))}
          {properties.length === 0 && (
            <div className="md:col-span-4 h-[250px] flex items-center justify-center border-2 border-dashed border-white/10 rounded-2xl">
              <p className="text-foreground/50 font-mono text-sm uppercase tracking-widest">No properties in portfolio. Add one!</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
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
                <h3 className="text-xl font-bold font-mono">{editingId ? 'Edit Property' : 'Add Property'}</h3>
                <button onClick={handleCloseModal} className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      placeholder="e.g. Executive Suite 101"
                      required
                    />
                  </div>

                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Cover Image</label>
                    <div className="flex items-center gap-4">
                      {formData.imageUrl && (
                        <div 
                          className="w-16 h-16 rounded-lg bg-cover bg-center border border-white/10" 
                          style={{ backgroundImage: `url(${formData.imageUrl})` }}
                        />
                      )}
                      <label className="flex-1 flex flex-col items-center justify-center p-4 border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:border-neon-blue transition-colors group">
                        <ImageIcon className="w-6 h-6 text-foreground/50 group-hover:text-neon-blue mb-2 transition-colors" />
                        <span className="text-xs font-bold text-foreground/50 uppercase tracking-widest group-hover:text-neon-blue transition-colors">
                          {formData.imageUrl ? "Change Image" : "Upload Image"}
                        </span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                      {formData.imageUrl && (
                        <button type="button" onClick={() => setFormData({...formData, imageUrl: undefined})} className="p-2 text-plasma-pink hover:bg-plasma-pink/10 rounded-lg transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Badge</label>
                    <input
                      type="text"
                      value={formData.badge}
                      onChange={(e) => setFormData({...formData, badge: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      placeholder="e.g. High Yield"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Price / Yield</label>
                    <input
                      type="text"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                      placeholder="e.g. 4,500 EGP/night"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Grid Size</label>
                    <select
                      value={formData.size}
                      onChange={(e) => setFormData({...formData, size: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                    >
                      {SIZES.map(s => <option key={s.value} value={s.value} className="bg-background">{s.label}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-widest">Color Theme</label>
                    <select
                      value={formData.gradient}
                      onChange={(e) => setFormData({...formData, gradient: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 outline-none focus:border-neon-blue transition-colors text-white text-sm"
                    >
                      {GRADIENTS.map(g => <option key={g.value} value={g.value} className="bg-background">{g.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-white/5">
                  <button type="button" onClick={handleCloseModal} className="px-5 py-2.5 rounded-lg text-sm font-bold text-foreground/70 hover:text-white hover:bg-white/5 transition-colors uppercase tracking-wider">
                    Cancel
                  </button>
                  <button type="submit" className="px-5 py-2.5 bg-neon-blue text-black rounded-lg text-sm font-bold hover:bg-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all uppercase tracking-wider">
                    Save Property
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
