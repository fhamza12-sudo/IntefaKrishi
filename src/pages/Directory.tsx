import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Star, ChevronRight, User, ShieldCheck } from 'lucide-react';
import { Dealer } from '../types';
import { motion } from 'motion/react';

const MOCK_DEALERS: Dealer[] = [
  {
    id: '1',
    name: 'মেসার্স সততা ট্রেডার্স (Satata Traders)',
    phone: '01XXXXXXXXX',
    address: 'বগুড়া সদর বাজার, বগুড়া।',
    location: { lat: 24.8481, lng: 89.3730 }
  },
  {
    id: '2',
    name: 'বিসমিল্লাহ বীজ ভাণ্ডার (Bismillah Beej)',
    phone: '01811-987654',
    address: 'শেরপুর বাসস্ট্যান্ড, বগুড়া।',
    location: { lat: 24.6775, lng: 89.4183 }
  },
  {
    id: '3',
    name: 'জননী এন্টারপ্রাইজ (Janani Enterprise)',
    phone: '01913-112233',
    address: 'শিবগঞ্জ বাজার, বগুড়া।',
    location: { lat: 24.9814, lng: 89.3164 }
  }
];

export default function Directory() {
  const [activeTab, setActiveTab] = useState<'dealers' | 'officer'>('dealers');

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-800">যোগাযোগ ও ঠিকানা</h2>
        <p className="text-slate-500 text-sm">আপনার নিকটস্থ ইনতেফা প্রতিনিধি</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
        <button 
          onClick={() => setActiveTab('dealers')}
          className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'dealers' ? 'bg-green-700 text-white shadow-md' : 'text-slate-500'
          }`}
        >
          নিকটস্থ ডিলার (Dealers)
        </button>
        <button 
          onClick={() => setActiveTab('officer')}
          className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'officer' ? 'bg-green-700 text-white shadow-md' : 'text-slate-500'
          }`}
        >
          অফিসার (Officer)
        </button>
      </div>

      {activeTab === 'dealers' ? (
        <div className="space-y-4">
          {MOCK_DEALERS.map((dealer, i) => (
            <motion.div 
              key={dealer.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 leading-tight">{dealer.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
                      <span className="text-[10px] text-slate-400 ml-1">(১২০+ রেটিং)</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">২.৫ কিমি দূরে</span>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex items-start gap-2 text-slate-500 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p>{dealer.address}</p>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <p>{dealer.phone}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <a 
                  href={`tel:${dealer.phone}`}
                  className="flex-1 bg-green-700 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                >
                  <Phone className="w-4 h-4" /> কল করুন
                </a>
                <button className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all">
                  <MessageSquare className="w-4 h-4" /> মেসেজ
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[40px] p-8 shadow-xl border border-green-100 text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="w-32 h-32 bg-slate-100 rounded-full mx-auto mb-6 border-4 border-white shadow-lg overflow-hidden">
              <img src="https://picsum.photos/seed/officer/200/200" alt="Officer" className="w-full h-full object-cover" />
            </div>
            <div className="inline-flex items-center gap-1 bg-green-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase mb-2">
              <ShieldCheck className="w-3 h-3" /> ভেরিফাইড অফিসার
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-1">ফাহাদ হামজা (Fahad Hamza)</h3>
            <p className="text-slate-500 font-medium mb-6">টেরিটরি অফিসার, ইনতেফা (বগুড়া)</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-3xl">
                <h4 className="text-xs text-slate-400 font-bold uppercase mb-1">অভিজ্ঞতা</h4>
                <p className="text-lg font-bold text-slate-800">৫+ বছর</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-3xl">
                <h4 className="text-xs text-slate-400 font-bold uppercase mb-1">সহায়তা</h4>
                <p className="text-lg font-bold text-slate-800">১০কে+ কৃষক</p>
              </div>
            </div>

            <div className="space-y-3">
              <a 
                href="tel:01000000000"
                className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-all"
              >
                <Phone className="w-6 h-6" /> সরাসরি কথা বলুন
              </a>
              <button className="w-full py-4 bg-white border-2 border-green-700 text-green-700 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 active:scale-95 transition-all">
                <MessageSquare className="w-6 h-6" /> হোয়াটসঅ্যাপ মেসেজ
              </button>
            </div>
          </div>
          <div className="absolute -left-10 -top-10 w-40 h-40 bg-green-50 rounded-full blur-3xl opacity-50" />
        </motion.div>
      )}

      <div className="bg-yellow-400 rounded-3xl p-6 shadow-lg flex items-center justify-between">
        <div>
          <h4 className="font-bold text-green-900 text-lg">জরুরী কৃষি সেবা?</h4>
          <p className="text-green-800 text-xs font-medium">কল করুন আমাদের হটলাইনে (২৪/৭)</p>
        </div>
        <div className="w-14 h-14 bg-green-900 text-yellow-400 rounded-2xl flex items-center justify-center shadow-xl">
          <Phone className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
}
