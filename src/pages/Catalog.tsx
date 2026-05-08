import React, { useState } from 'react';
import { Search, Play, QrCode, ChevronRight, Package, ShieldCheck, Droplets, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INTEFA_PRODUCTS, IntefaProduct } from '../constants/intefaData';

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<IntefaProduct | null>(null);

  const categories = ['All', 'Herbicide', 'Fungicide', 'Pesticide', 'Fertilizer', 'Public Health'];

  const filteredProducts = INTEFA_PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                         p.targets.toLowerCase().includes(search.toLowerCase()) ||
                         p.ingredients.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'Herbicide': return 'আগাছানাশক';
      case 'Fungicide': return 'ছত্রাকনাশক';
      case 'Pesticide': return 'কীটনাশক';
      case 'Fertilizer': return 'সার';
      case 'Public Health': return 'জনস্বাস্থ্য';
      default: return 'সব পণ্য';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-green-800">ইনতেফা পণ্য তালিকা</h2>
        <button className="p-3 bg-yellow-400 text-green-900 rounded-2xl shadow-lg active:scale-95">
          <QrCode className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="পণ্য খুঁজুন (Search Product)..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat 
                ? 'bg-green-700 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredProducts.map((p, idx) => (
          <motion.div 
            key={`${p.name}-${idx}`}
            layoutId={`${p.name}-${idx}`}
            onClick={() => setSelectedProduct(p)}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex gap-4 items-center cursor-pointer active:scale-98 transition-all"
          >
            <div className="w-20 h-20 rounded-2xl bg-slate-50 overflow-hidden flex-shrink-0 flex items-center justify-center border border-slate-100">
              <Package className="w-10 h-10 text-green-600 opacity-20" />
            </div>
            <div className="flex-1">
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full uppercase mb-1 inline-block">
                {getCategoryLabel(p.category)}
              </span>
              <h3 className="text-lg font-bold text-slate-800 leading-tight">{p.name}</h3>
              <p className="text-[10px] text-slate-400 font-mono mb-1">{p.ingredients}</p>
              <p className="text-xs text-slate-500 line-clamp-1">{p.targets}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300" />
          </motion.div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-400">কোনো পণ্য পাওয়া যায়নি</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md rounded-t-[40px] sm:rounded-[40px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="relative h-48 bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center">
                <Package className="w-24 h-24 text-white/20" />
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white font-bold shadow-lg hover:bg-white/30 transition-all"
                >
                  ✕
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-bold text-green-200 uppercase mb-1 block">{getCategoryLabel(selectedProduct.category)}</span>
                  <h2 className="text-2xl font-bold text-white">{selectedProduct.name}</h2>
                  <p className="text-xs text-green-100 opacity-80">{selectedProduct.ingredients}</p>
                </div>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                    <ShieldCheck className="w-6 h-6 text-green-600 mb-2" />
                    <h4 className="font-bold text-green-800 text-xs mb-1">কাজ (Targets)</h4>
                    <p className="text-green-700 text-[11px] leading-relaxed">{selectedProduct.targets}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                    <Droplets className="w-6 h-6 text-blue-600 mb-2" />
                    <h4 className="font-bold text-blue-800 text-xs mb-1">মাত্রা (Dosage)</h4>
                    <p className="text-blue-700 text-[11px] leading-relaxed">{selectedProduct.dosage}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-xs mb-2">প্রয়োগ পদ্ধতি (Application)</h4>
                  <p className="text-slate-600 text-[11px] leading-relaxed">{selectedProduct.application}</p>
                </div>

                {selectedProduct.crops.length > 0 && (
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs mb-2">প্রযোজ্য ফসল (Crops)</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.crops.map(crop => (
                        <span key={crop} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold">
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-green-800 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <Package className="w-6 h-6" />
                    অর্ডার করুন (Order Now)
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-3">রেজি. নং: {selectedProduct.regNo || 'প্রযোজ্য নয়'}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
