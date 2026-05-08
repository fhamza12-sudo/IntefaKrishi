import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertCircle, Sprout, Loader2, Info, BookOpen, CalendarDays, Search, X as CloseIcon } from 'lucide-react';
import { format, addMonths, subMonths } from 'date-fns';
import { bn } from 'date-fns/locale';
import { motion, AnimatePresence } from 'motion/react';
import { CROP_CATEGORIES, CROPS } from '../constants/locationData';
import { getCalendarAdvice } from '../services/aiService';
import { auth, localApi } from '../firebase';
import Markdown from 'react-markdown';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState(CROP_CATEGORIES[0].id);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState('Kalaroa, Satkhira');
  const [favoriteCrops, setFavoriteCrops] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchUserData() {
      const user = auth.currentUser;
      if (user) {
        try {
          const userData = await localApi.getUserData(user.uid);
          if (userData) {
            if (userData.preferences?.district) {
              setUserLocation(userData.preferences.district);
            }
            if (userData.preferences?.primaryCrops) {
              setFavoriteCrops(userData.preferences.primaryCrops);
            }
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    }
    fetchUserData();
  }, []);

  useEffect(() => {
    if (selectedCrop) {
      fetchAdvice();
    }
  }, [selectedCrop, currentDate]);

  const fetchAdvice = async () => {
    if (!selectedCrop) return;
    setAdvice(null);
    setLoading(true);
    const monthName = format(currentDate, 'MMMM');
    const cropName = CROPS.find(c => c.id === selectedCrop)?.bn || selectedCrop;
    
    const result = await getCalendarAdvice({
      crop: cropName,
      month: monthName,
      location: userLocation
    });
    
    setAdvice(result);
    setLoading(false);
  };

  const toBanglaNumerals = (num: string | number) => {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().replace(/\d/g, (digit) => banglaDigits[parseInt(digit)]);
  };

  const getBanglaDate = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    let banglaYear = year - 593;
    if (month < 4 || (month === 4 && day < 14)) {
      banglaYear = year - 594;
    }
    
    const banglaMonths = [
      "বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"
    ];
    
    // Simplified mapping
    let banglaMonthIndex;
    if (month === 4) banglaMonthIndex = day >= 14 ? 0 : 11;
    else if (month === 5) banglaMonthIndex = day >= 15 ? 1 : 0;
    else if (month === 6) banglaMonthIndex = day >= 16 ? 2 : 1;
    else if (month === 7) banglaMonthIndex = day >= 17 ? 3 : 2;
    else if (month === 8) banglaMonthIndex = day >= 17 ? 4 : 3;
    else if (month === 9) banglaMonthIndex = day >= 17 ? 5 : 4;
    else if (month === 10) banglaMonthIndex = day >= 17 ? 6 : 5;
    else if (month === 11) banglaMonthIndex = day >= 16 ? 7 : 6;
    else if (month === 12) banglaMonthIndex = day >= 16 ? 8 : 7;
    else if (month === 1) banglaMonthIndex = day >= 15 ? 9 : 8;
    else if (month === 2) banglaMonthIndex = day >= 14 ? 10 : 9;
    else if (month === 3) banglaMonthIndex = day >= 15 ? 11 : 10;
    else banglaMonthIndex = 0;
    
    return `${banglaMonths[banglaMonthIndex]} ${toBanglaNumerals(banglaYear)}`;
  };

  const filteredCrops = CROPS.filter(crop => {
    const matchesSearch = crop.bn.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          crop.id.toLowerCase().includes(searchQuery.toLowerCase());
    if (searchQuery) return matchesSearch;
    
    if (showFavoritesOnly) return favoriteCrops.includes(crop.id);
    return crop.category === selectedCategory;
  });

  return (
    <div className="space-y-6 pb-20">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-800 font-sans">কৃষি পঞ্জিকা (Agri Calendar)</h2>
        <div className="mt-2 flex flex-col items-center gap-1">
          <div className="bg-green-100 text-green-800 px-4 py-1 rounded-full text-xs font-bold font-sans">
            আজকের তারিখ: {toBanglaNumerals(format(new Date(), 'd'))} {format(new Date(), 'MMMM', { locale: bn })}, {toBanglaNumerals(format(new Date(), 'yyyy'))}
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">
            বাংলা সাল: {getBanglaDate(new Date())}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <input 
          type="text"
          placeholder="ফসল খুঁজুন (Search crops...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-10 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-4 flex items-center"
          >
            <CloseIcon className="w-4 h-4 text-slate-400" />
          </button>
        )}
      </div>

      {/* Month Selector */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
        <button 
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          className="p-2 hover:bg-slate-50 rounded-full text-slate-400"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <h3 className="text-xl font-bold text-slate-800 font-sans">
            {format(currentDate, 'MMMM', { locale: bn })}, {toBanglaNumerals(format(currentDate, 'yyyy'))}
          </h3>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-sans">
            {format(currentDate, 'MMMM yyyy')}
          </span>
        </div>
        <button 
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          className="p-2 hover:bg-slate-50 rounded-full text-slate-400"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Category Selector */}
      {!searchQuery && (
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => {
              setShowFavoritesOnly(true);
              setSelectedCrop(null);
              setAdvice(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 font-sans ${
              showFavoritesOnly 
              ? 'bg-yellow-500 text-white shadow-md' 
              : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <Clock className="w-3 h-3" />
            পছন্দের ফসল
          </button>
          {CROP_CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setShowFavoritesOnly(false);
                setSelectedCrop(null);
                setAdvice(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all font-sans ${
                !showFavoritesOnly && selectedCategory === cat.id 
                ? 'bg-green-700 text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {cat.bn}
            </button>
          ))}
        </div>
      )}

      {/* Crop Selector */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {filteredCrops.map(crop => (
          <button
            key={crop.id}
            onClick={() => setSelectedCrop(crop.id)}
            className={`p-3 rounded-2xl text-center transition-all flex flex-col items-center gap-2 border font-sans ${
              selectedCrop === crop.id
              ? 'bg-green-100 border-green-500 text-green-800 shadow-sm'
              : 'bg-white border-slate-100 text-slate-600 hover:border-green-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              selectedCrop === crop.id ? 'bg-green-500 text-white' : 'bg-slate-50 text-slate-400'
            }`}>
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold leading-tight font-sans">{crop.bn}</span>
          </button>
        ))}
        {filteredCrops.length === 0 && (
          <div className="col-span-full py-8 text-center text-slate-400 font-sans">
            কোনো ফসল পাওয়া যায়নি
          </div>
        )}
      </div>

      {/* Advice Display */}
      <div className="min-h-[200px]">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-12 space-y-4"
            >
              <Loader2 className="w-10 h-10 text-green-600 animate-spin" />
              <p className="text-slate-500 font-medium font-sans">পরামর্শ লোড হচ্ছে...</p>
            </motion.div>
          ) : advice ? (
            <motion.div 
              key="advice"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                    <CalendarDays className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 font-sans">
                      {CROPS.find(c => c.id === selectedCrop)?.bn} - এর পরামর্শ
                    </h3>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider font-sans">
                      {format(currentDate, 'MMMM', { locale: bn })} মাস | {userLocation}
                    </p>
                  </div>
                </div>

                <div className="markdown-body prose prose-slate max-w-none prose-headings:text-green-800 prose-headings:font-bold prose-p:text-slate-600 prose-li:text-slate-600 font-sans">
                  <Markdown>{advice}</Markdown>
                </div>
              </div>

              <div className="bg-blue-600 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 flex items-start gap-4">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <Info className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 font-sans">সতর্কতা</h4>
                    <p className="text-sm opacity-90 leading-relaxed font-sans">
                      আবহাওয়ার পরিবর্তনের কারণে পরামর্শ পরিবর্তিত হতে পারে। নিয়মিত অ্যাপ চেক করুন।
                    </p>
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-slate-50 rounded-[32px] border-2 border-dashed border-slate-200"
            >
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium font-sans">একটি ফসল নির্বাচন করে পরামর্শ দেখুন</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
