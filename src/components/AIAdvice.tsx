import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, AlertCircle, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getPersonalizedFarmingAdvice } from '../services/aiService';
import { auth, localApi } from '../firebase';
import Markdown from 'react-markdown';

interface AIAdviceProps {
  weather: {
    temp: number;
    condition: string;
    humidity: number;
  } | null;
  locationName: string;
  language: 'en' | 'bn';
}

export default function AIAdvice({ weather, locationName, language }: AIAdviceProps) {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(true);
  const user = auth.currentUser;

  const fetchAdvice = async () => {
    if (!weather) return;
    
    setLoading(true);
    setError(null);
    
    try {
      let crops: string[] = [];
      let location = locationName;
      
      if (user) {
        const userData = await localApi.getUserData(user.uid);
        if (userData) {
          crops = userData.preferences?.primaryCrops || [];
          if (userData.preferences?.district) {
            location = userData.preferences.district;
          }
        }
      }
      
      if (crops.length === 0) {
        if (location.includes('Bogura') || location.includes('বগুড়া')) crops = ['Rice', 'Potato', 'Chili'];
        else if (location.includes('Rajshahi') || location.includes('রাজশাহী')) crops = ['Mango', 'Rice', 'Wheat'];
        else if (location.includes('Dhaka') || location.includes('ঢাকা')) crops = ['Vegetables', 'Rice'];
        else crops = ['Rice', 'Jute', 'Vegetables'];
      }
      
      const result = await getPersonalizedFarmingAdvice({
        crops,
        weather,
        location
      });
      
      setAdvice(result || null);
    } catch (err) {
      console.error(err);
      setError(language === 'bn' ? "পরামর্শ লোড করতে সমস্যা হয়েছে।" : "Failed to load advice.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (weather && !advice && !loading) {
      fetchAdvice();
    }
  }, [weather]);

  if (!weather) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[32px] overflow-hidden shadow-lg border border-green-100"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between bg-gradient-to-r from-green-700 to-green-800 text-white"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
            <Sparkles className="w-6 h-6 text-yellow-300" />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-lg leading-tight font-sans">{language === 'bn' ? 'কৃষি পরামর্শ' : 'Agri Advice'}</h3>
            <p className="text-[10px] text-green-100 opacity-80 font-sans">
              {language === 'bn' 
                ? `আপনার ফসলের জন্য বিশেষ টিপস` 
                : `Special tips for your crops`}
            </p>
          </div>
        </div>
        {isOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 space-y-4">
              <div className="bg-green-50 p-3 rounded-2xl border border-green-100">
                <p className="text-xs font-bold text-green-800 font-sans">
                  {language === 'bn' 
                    ? `সুধী কৃষক, আপনার আজকের পরামর্শ:` 
                    : `Dear Farmer, your advice for today:`}
                </p>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-3">
                  <Loader2 className="w-10 h-10 text-green-600 animate-spin" />
                  <p className="text-sm text-slate-500 font-medium font-sans">
                    {language === 'bn' ? 'আপনার জন্য কৃষি পরামর্শ তৈরি করছে...' : 'Generating your farming advice...'}
                  </p>
                </div>
              ) : error ? (
                <div className="p-4 bg-red-50 rounded-2xl flex items-center gap-3 text-red-600">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium font-sans">{error}</p>
                  <button onClick={fetchAdvice} className="ml-auto p-2 hover:bg-red-100 rounded-full transition-colors">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none prose-green">
                  <div className="markdown-body text-slate-700 text-sm leading-relaxed font-sans">
                    <Markdown>{advice || ''}</Markdown>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-sans">
                      {language === 'bn' ? 'সর্বশেষ আপডেট: আজ' : 'Last updated: Today'}
                    </span>
                    <button 
                      onClick={fetchAdvice}
                      className="flex items-center gap-2 text-xs font-bold text-green-700 hover:bg-green-50 px-3 py-1.5 rounded-full transition-all font-sans"
                    >
                      <RefreshCw className="w-3 h-3" />
                      {language === 'bn' ? 'আবার আপডেট করুন' : 'Update Again'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
