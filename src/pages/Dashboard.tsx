import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Cloud, Wind, Droplets, TrendingUp, TrendingDown, Minus, MapPin, Phone, Bug, Package, Calendar, User, Mic, Scan, Camera, Sprout, ShoppingCart, QrCode, MessageSquare, RefreshCw, ChevronDown, X } from 'lucide-react';
import { getLocalWeather } from '../services/dataService';
import { WeatherData } from '../types';
import VoiceButton from '../components/VoiceButton';
import { motion, AnimatePresence } from 'motion/react';
import { auth, localApi } from '../firebase';
import { DIVISIONS, DISTRICTS, UPAZILLAS } from '../constants/locationData';

import VoiceOver from '../components/VoiceOver';
import AIAdvice from '../components/AIAdvice';
import VoiceSearch from '../components/VoiceSearch';
import PointScanner from '../components/PointScanner';

export default function Dashboard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userLocation, setUserLocation] = useState({ 
    lat: 22.8714, 
    lon: 89.0414, 
    nameEn: 'Kalaroa, Satkhira',
    nameBn: 'কলারোয়া, সাতক্ষীরা'
  });
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [language, setLanguage] = useState<'en' | 'bn'>('bn');
  
  const [selectedDivision, setSelectedDivision] = useState('Khulna');
  const [selectedDistrict, setSelectedDistrict] = useState('Satkhira');
  const [selectedUpazilla, setSelectedUpazilla] = useState('Satkhira Sadar');

  const user = auth.currentUser;

  const loadWeatherData = async (lat: number, lon: number) => {
    try {
      setRefreshing(true);
      const w = await getLocalWeather(lat, lon);
      setWeather(w);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    async function init() {
      let lat = 22.8714;
      let lon = 89.0414;
      let nameEn = 'Kalaroa, Satkhira';
      let nameBn = 'কলারোয়া, সাতক্ষীরা';

      if (user) {
        try {
          const userData = await localApi.getUserData(user.uid);
          if (userData) {
            if (userData.preferences?.language) {
              setLanguage(userData.preferences.language);
            }
            if (userData.preferences?.district) {
              const distEn = userData.preferences.district;
              const upzEn = userData.preferences.upazilla || '';
              
              // Find Bangla names
              const divEn = userData.preferences.division || 'Khulna';
              const districtObj = DISTRICTS[divEn]?.find(d => d.en === distEn);
              const upazillaObj = UPAZILLAS[distEn]?.find(u => u.en === upzEn);
              
              const distBn = districtObj?.bn || distEn;
              const upzBn = upazillaObj?.bn || upzEn;

              nameEn = `${upzEn ? upzEn + ', ' : ''}${distEn}`;
              nameBn = `${upzBn ? upzBn + ', ' : ''}${distBn}`;
              
              // Simple mapping for demo
              if (distEn === 'Bogura') { lat = 24.8481; lon = 89.3730; }
              else if (distEn === 'Dhaka') { lat = 23.8103; lon = 90.4125; }
              
              setSelectedDivision(divEn);
              setSelectedDistrict(distEn);
              setSelectedUpazilla(upzEn || (DISTRICTS[divEn]?.[0]?.en || ''));
              
              setUserLocation({ lat, lon, nameEn, nameBn });
            }
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
      loadWeatherData(lat, lon);
    }
    init();
  }, [user]);

  const handleLocationChange = () => {
    let lat = 22.8714;
    let lon = 89.0414;
    
    if (selectedDistrict === 'Bogura') { lat = 24.8481; lon = 89.3730; }
    else if (selectedDistrict === 'Dhaka') { lat = 23.8103; lon = 90.4125; }
    
    const districtObj = DISTRICTS[selectedDivision]?.find(d => d.en === selectedDistrict);
    const upazillaObj = UPAZILLAS[selectedDistrict]?.find(u => u.en === selectedUpazilla);
    
    const nameEn = `${selectedUpazilla}, ${selectedDistrict}`;
    const nameBn = `${upazillaObj?.bn || selectedUpazilla}, ${districtObj?.bn || selectedDistrict}`;
    
    setUserLocation({ lat, lon, nameEn, nameBn });
    loadWeatherData(lat, lon);
    setShowLocationPicker(false);
  };

  const toBanglaNumerals = (num: string | number) => {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().replace(/\d/g, (digit) => banglaDigits[parseInt(digit)]);
  };

  const formatValue = (val: string | number) => {
    return language === 'bn' ? toBanglaNumerals(val) : val;
  };

  const translateCondition = (condition: string) => {
    if (language !== 'bn') return condition;
    
    const mapping: Record<string, string> = {
      "Sunny": "রৌদ্রোজ্জ্বল",
      "Mainly Clear": "প্রধানত পরিষ্কার",
      "Partly Cloudy": "আংশিক মেঘলা",
      "Overcast": "মেঘলা",
      "Fog": "কুয়াশা",
      "Depositing Rime Fog": "কুয়াশা",
      "Light Drizzle": "হালকা গুঁড়ি গুঁড়ি বৃষ্টি",
      "Moderate Drizzle": "গুঁড়ি গুঁড়ি বৃষ্টি",
      "Dense Drizzle": "ঘন গুঁড়ি গুঁড়ি বৃষ্টি",
      "Slight Rain": "হালকা বৃষ্টি",
      "Moderate Rain": "মাঝারি বৃষ্টি",
      "Heavy Rain": "ভারী বৃষ্টি",
      "Slight Snow": "হালকা তুষারপাত",
      "Moderate Snow": "মাঝারি তুষারপাত",
      "Heavy Snow": "ভারী তুষারপাত",
      "Slight Rain Showers": "হালকা বৃষ্টি",
      "Moderate Rain Showers": "মাঝারি বৃষ্টি",
      "Violent Rain Showers": "প্রবল বৃষ্টি",
      "Thunderstorm": "বজ্রবিদ্যুৎসহ বৃষ্টি",
      "Clear": "পরিষ্কার"
    };
    
    return mapping[condition] || condition;
  };

  if (loading) return <div className="flex justify-center items-center h-64 text-green-800 font-bold font-sans">লোড হচ্ছে... (Loading...)</div>;

  return (
    <div className="space-y-4 pb-10">
      <VoiceOver text={language === 'bn' ? `ইনতেফা কৃষি সেবায় আপনাকে স্বাগতম। আপনার আজকের কৃষি তথ্য এখানে দেখুন।` : `Welcome to Intefa Krishi Seba. View your daily farming information here.`} />
      
      {/* Guest Welcome / Login Prompt */}
      {!user && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-400 rounded-2xl p-4 flex items-center justify-between shadow-lg"
        >
          <div className="flex-1">
            <h3 className="font-bold text-green-900 font-sans">{language === 'bn' ? 'সব সুবিধা পেতে লগইন করুন' : 'Login for full access'}</h3>
            <p className="text-xs text-green-800 font-medium font-sans">{language === 'bn' ? 'পয়েন্ট ও ইতিহাস সেভ করতে লগইন প্রয়োজন।' : 'Login required to save points and history.'}</p>
          </div>
          <Link 
            to="/login"
            className="bg-green-900 text-yellow-400 px-4 py-2 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-all font-sans"
          >
            {language === 'bn' ? 'লগইন (Login)' : 'Login'}
          </Link>
        </motion.div>
      )}

      {/* Weather Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#1B3C1A] to-[#0E240D] rounded-[32px] p-6 text-white border border-green-700/30 relative overflow-hidden shadow-xl"
      >
        <div className="absolute top-4 right-6 flex items-center gap-2">
          <button 
            onClick={() => loadWeatherData(userLocation.lat, userLocation.lon)}
            className={`p-1.5 bg-white/10 rounded-full hover:bg-white/20 transition-all ${refreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="w-3 h-3" />
          </button>
          <button 
            onClick={() => setShowLocationPicker(true)}
            className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 hover:bg-white/20 transition-all"
          >
            <MapPin className="w-3 h-3 text-yellow-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-sans">
              {language === 'bn' ? userLocation.nameBn : userLocation.nameEn}
            </span>
            <ChevronDown className="w-3 h-3 text-white/50" />
          </button>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Sun className="w-16 h-16 text-yellow-400 drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]" />
            <div>
              <div className="text-4xl font-black leading-none font-sans">{weather ? formatValue(weather.temp) : '--'}°{language === 'bn' ? 'সে' : 'C'}</div>
              <div className="text-sm font-bold text-green-300 font-sans mt-1">
                {weather ? translateCondition(weather.condition) : '--'}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest font-sans">{language === 'bn' ? 'আর্দ্রতা' : 'Humidity'}</div>
            <div className="text-xl font-black font-sans">{weather ? formatValue(weather.humidity) : '--'}%</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl">
            <Wind className="w-4 h-4 text-blue-300" />
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase font-sans">{language === 'bn' ? 'বাতাস' : 'Wind'}</div>
              <div className="text-xs font-bold font-sans">{weather ? formatValue(weather.windSpeed) : '--'} {language === 'bn' ? 'কিমি/ঘণ্টা' : 'km/h'}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 p-3 rounded-2xl">
            <Droplets className="w-4 h-4 text-cyan-300" />
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase font-sans">{language === 'bn' ? 'বৃষ্টির সম্ভাবনা' : 'Rain Chance'}</div>
              <div className="text-xs font-bold font-sans">{formatValue(5)}%</div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-400/10 border border-yellow-400/20 rounded-2xl">
          <p className="text-xs font-bold text-yellow-400 text-center font-sans">
            {weather?.advice}
          </p>
        </div>
      </motion.div>

      {/* Location Picker Modal */}
      <AnimatePresence>
        {showLocationPicker && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] w-full max-w-sm p-6 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-800 font-sans">{language === 'bn' ? 'অবস্থান পরিবর্তন করুন' : 'Change Location'}</h3>
                <button onClick={() => setShowLocationPicker(false)} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 font-sans">{language === 'bn' ? 'বিভাগ' : 'Division'}</label>
                  <div className="relative">
                    <select 
                      value={selectedDivision}
                      onChange={(e) => {
                        setSelectedDivision(e.target.value);
                        setSelectedDistrict(DISTRICTS[e.target.value]?.[0]?.en || '');
                        setSelectedUpazilla('');
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none font-sans"
                    >
                      {DIVISIONS.map(d => <option key={d.en} value={d.en}>{language === 'bn' ? d.bn : d.en}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 font-sans">{language === 'bn' ? 'জেলা' : 'District'}</label>
                  <div className="relative">
                    <select 
                      value={selectedDistrict}
                      onChange={(e) => {
                        setSelectedDistrict(e.target.value);
                        setSelectedUpazilla(UPAZILLAS[e.target.value]?.[0]?.en || '');
                      }}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none font-sans"
                    >
                      {(DISTRICTS[selectedDivision] || []).map(d => <option key={d.en} value={d.en}>{language === 'bn' ? d.bn : d.en}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 font-sans">{language === 'bn' ? 'উপজেলা' : 'Upazilla'}</label>
                  <div className="relative">
                    <select 
                      value={selectedUpazilla}
                      onChange={(e) => setSelectedUpazilla(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none font-sans"
                    >
                      {(UPAZILLAS[selectedDistrict] || []).map(u => <option key={u.en} value={u.en}>{language === 'bn' ? u.bn : u.en}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleLocationChange}
                className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-all font-sans"
              >
                {language === 'bn' ? 'নিশ্চিত করুন' : 'Confirm'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Advice Section */}
      <AIAdvice 
        weather={weather} 
        locationName={language === 'bn' ? userLocation.nameBn : userLocation.nameEn}
        language={language}
      />

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-3 gap-3">
        <QuickActionButton 
          to="/scanner" 
          icon={Camera} 
          label={language === 'bn' ? 'কীট/রোগ নির্ণয়' : 'Pest/Disease Diagnosis'} 
          color="bg-[#1B3C1A] text-white border-green-700/30"
          iconColor="text-white"
        />
        <QuickActionButton 
          to="/calendar" 
          icon={Sprout} 
          label={language === 'bn' ? 'কৃষি পঞ্জিকা' : 'Agri Calendar'} 
          color="bg-[#1B3C1A] text-white border-green-700/30"
          iconColor="text-white"
        />
        <QuickActionButton 
          to="/catalog" 
          icon={ShoppingCart} 
          label={language === 'bn' ? 'পণ্য কিনুন' : 'Buy Products'} 
          color="bg-[#8B6508] text-white border-yellow-700/30"
          iconColor="text-white"
        />
      </div>

      {/* Expert Section */}
      <div className="bg-[#1B3C1A] rounded-2xl overflow-hidden border border-green-700/30 flex">
        <div className="w-1/3 bg-[#D4A017] p-2 flex items-end justify-center">
          <img 
            src="https://picsum.photos/seed/officer/200/300" 
            alt="Territory Officer" 
            className="w-full h-auto object-cover rounded-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="w-2/3 p-4 flex flex-col justify-center space-y-3">
          <div>
            <h3 className="text-xl font-bold text-white font-sans">{language === 'bn' ? 'ইনতেফা বিশেষজ্ঞ' : 'Intefa Expert'}</h3>
            <p className="text-sm text-slate-300 font-sans">Territory Officer</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 bg-[#8B6508] rounded-full flex items-center justify-center text-white shadow-lg">
              <MessageSquare className="w-5 h-5" />
            </button>
            <button className="flex-1 bg-[#D4A017] text-green-900 font-bold py-2 px-4 rounded-full flex items-center justify-center gap-2 shadow-lg font-sans">
              {language === 'bn' ? 'কল করুন' : 'Call Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center gap-4 pt-2">
        <div className="flex-1">
          <VoiceSearch />
        </div>
        <div className="w-px h-10 bg-white/10" />
        <div className="flex-1">
          <PointScanner />
        </div>
      </div>
    </div>
  );
}

function QuickActionButton({ to, icon: Icon, label, color, iconColor }: any) {
  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      className="w-full"
    >
      <Link
        to={to}
        className={`flex flex-col items-center justify-center p-4 rounded-2xl border shadow-sm transition-all w-full h-full ${color}`}
      >
        <Icon className={`w-10 h-10 mb-2 ${iconColor}`} />
        <span className="text-xs font-bold text-center leading-tight">{label}</span>
      </Link>
    </motion.div>
  );
}
