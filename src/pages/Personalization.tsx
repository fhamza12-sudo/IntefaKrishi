import React, { useState, useEffect } from 'react';
import { Settings, MapPin, Sprout, Languages, Bell, Shield, Save, User, Phone, Navigation, Loader2, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { auth, localApi } from '../firebase';
import { DIVISIONS, DISTRICTS, UPAZILLAS, CROPS } from '../constants/locationData';

export default function Personalization() {
  const user = auth.currentUser;
  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const [prefs, setPrefs] = useState({
    name: '',
    phone: '',
    division: 'Khulna',
    district: 'Satkhira',
    upazilla: 'Kalaroa',
    ward: '01',
    language: 'bn',
    location: 'Kalaroa, Satkhira',
    primaryCrops: ['Rice'],
    notifications: true
  });

  useEffect(() => {
    async function loadPrefs() {
      if (!user) return;
      try {
        const userData = await localApi.getUserData(user.uid);
        if (userData) {
          setPrefs(prev => ({
            ...prev,
            ...userData.preferences,
            name: userData.name || userData.preferences?.name || '',
            phone: userData.phone || userData.preferences?.phone || ''
          }));
        }
      } catch (error) {
        console.error("Error loading preferences", error);
      }
    }
    loadPrefs();
  }, [user]);

  const handleGpsAutoInput = () => {
    if (!("geolocation" in navigator)) {
      alert("আপনার ব্রাউজারে জিপিএস সাপোর্ট করে না।");
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        // In a real app, we would use a reverse geocoding API.
        // For now, we simulate a successful find in Bogura for the demo.
        setTimeout(() => {
          setPrefs(prev => ({
            ...prev,
            division: 'Rajshahi',
            district: 'Bogura',
            upazilla: 'Bogura Sadar',
            ward: '01',
            location: 'Bogura'
          }));
          setGpsLoading(false);
        }, 1500);
      },
      (error) => {
        console.error(error);
        alert("অবস্থান পাওয়া যায়নি। দয়া করে ম্যানুয়ালি ইনপুট দিন।");
        setGpsLoading(false);
      }
    );
  };

  const handleSave = async () => {
    if (!user) {
      alert("পছন্দগুলো সেভ করতে লগইন করুন। (Please login to save preferences)");
      return;
    }
    setLoading(true);
    try {
      // In a real app this would POST to /api/users/:id/update
      // For the mock, we can just log or assume success if the health is ok
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Error saving preferences", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCrop = (cropId: string) => {
    setPrefs(prev => ({
      ...prev,
      primaryCrops: prev.primaryCrops.includes(cropId)
        ? prev.primaryCrops.filter(c => c !== cropId)
        : [...prev.primaryCrops, cropId]
    }));
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-800">অ্যাপ পার্সোনালাইজেশন</h2>
        <p className="text-slate-500 text-sm">আপনার তথ্য ও পছন্দ অনুযায়ী অ্যাপটি সাজান</p>
      </div>

      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-8">
        {/* Profile Info */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <User className="w-5 h-5 text-green-600" />
            <h3>ব্যক্তিগত তথ্য (Profile Info)</h3>
          </div>
          <div className="space-y-3">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text"
                placeholder="আপনার নাম (Name)"
                value={prefs.name}
                onChange={(e) => setPrefs(prev => ({ ...prev, name: e.target.value }))}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="tel"
                placeholder="মোবাইল নম্বর (Phone Number)"
                value={prefs.phone}
                onChange={(e) => setPrefs(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Detailed Location */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-bold">
              <MapPin className="w-5 h-5 text-green-600" />
              <h3>বিস্তারিত ঠিকানা (Location)</h3>
            </div>
            <button 
              onClick={handleGpsAutoInput}
              disabled={gpsLoading}
              className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full active:scale-95 transition-all"
            >
              {gpsLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Navigation className="w-3 h-3" />}
              GPS On (Auto)
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Division */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">বিভাগ (Division)</label>
              <div className="relative">
                <select 
                  value={prefs.division}
                  onChange={(e) => setPrefs(prev => ({ ...prev, division: e.target.value, district: '', upazilla: '' }))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none"
                >
                  <option value="">বিভাগ নির্বাচন করুন</option>
                  {DIVISIONS.map(d => <option key={d.en} value={d.en}>{prefs.language === 'bn' ? d.bn : d.en}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* District */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 font-sans">জেলা (District)</label>
              <div className="relative">
                <select 
                  value={prefs.district}
                  disabled={!prefs.division}
                  onChange={(e) => setPrefs(prev => ({ ...prev, district: e.target.value, upazilla: '' }))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none disabled:opacity-50 font-sans"
                >
                  <option value="">জেলা নির্বাচন করুন</option>
                  {(DISTRICTS[prefs.division] || []).map(d => <option key={d.en} value={d.en}>{prefs.language === 'bn' ? d.bn : d.en}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Upazilla */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1 font-sans">উপজেলা (Upazilla)</label>
              <div className="relative">
                <select 
                  value={prefs.upazilla}
                  disabled={!prefs.district}
                  onChange={(e) => setPrefs(prev => ({ ...prev, upazilla: e.target.value }))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm appearance-none disabled:opacity-50 font-sans"
                >
                  <option value="">উপজেলা নির্বাচন করুন</option>
                  {(UPAZILLAS[prefs.district] || []).map(u => <option key={u.en} value={u.en}>{prefs.language === 'bn' ? u.bn : u.en}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Ward */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">ওয়ার্ড (Ward)</label>
              <input 
                type="text"
                placeholder="Ward Number (e.g. 01)"
                value={prefs.ward}
                onChange={(e) => setPrefs(prev => ({ ...prev, ward: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Language */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <Languages className="w-5 h-5 text-green-600" />
            <h3>ভাষা (Language)</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {['bn', 'en'].map(lang => (
              <button
                key={lang}
                onClick={() => setPrefs(prev => ({ ...prev, language: lang }))}
                className={`py-3 rounded-2xl font-bold text-sm transition-all ${
                  prefs.language === lang 
                  ? 'bg-green-700 text-white shadow-md' 
                  : 'bg-slate-50 text-slate-500 border border-slate-100'
                }`}
              >
                {lang === 'bn' ? 'বাংলা' : 'English'}
              </button>
            ))}
          </div>
        </section>

        {/* Crops */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <Sprout className="w-5 h-5 text-green-600" />
            <h3>আপনার ফসল (My Crops)</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {CROPS.map(crop => (
              <button
                key={crop.id}
                onClick={() => toggleCrop(crop.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  prefs.primaryCrops.includes(crop.id)
                  ? 'bg-green-100 text-green-700 border-green-200'
                  : 'bg-slate-50 text-slate-400 border-slate-100'
                } border`}
              >
                {crop.bn}
              </button>
            ))}
          </div>
        </section>

        {/* Notifications */}
        <section className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-green-600" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">নোটিফিকেশন</h4>
              <p className="text-[10px] text-slate-500">আবহাওয়ার সতর্কতা ও টিপস</p>
            </div>
          </div>
          <button 
            onClick={() => setPrefs(prev => ({ ...prev, notifications: !prev.notifications }))}
            className={`w-12 h-6 rounded-full transition-all relative ${prefs.notifications ? 'bg-green-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${prefs.notifications ? 'right-1' : 'left-1'}`} />
          </button>
        </section>
      </div>

      <button 
        onClick={handleSave}
        disabled={loading}
        className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
      >
        {loading ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <><Save className="w-5 h-5" /> সেভ করুন (Save Changes)</>}
      </button>

      {saved && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-green-600 font-bold text-sm"
        >
          সফলভাবে সেভ হয়েছে! (Saved Successfully)
        </motion.div>
      )}

      {!user && (
        <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 text-center">
          <p className="text-xs text-yellow-800">
            পছন্দগুলো স্থায়ীভাবে সেভ করতে দয়া করে <strong>লগইন</strong> করুন।
          </p>
        </div>
      )}
    </div>
  );
}
