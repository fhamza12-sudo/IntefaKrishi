import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Bug, Package, Calendar, MapPin, Menu, LogOut, Bell, User, X, Settings, ChevronRight, ShieldCheck, Info } from 'lucide-react';
import { auth } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error("Logout error", error);
    }
  };

  const navItems = [
    { path: '/', icon: Home, label: 'হোম', enLabel: 'Home' },
    { path: '/scanner', icon: Bug, label: 'স্ক্যানার', enLabel: 'Scanner' },
    { path: '/catalog', icon: Package, label: 'পণ্য', enLabel: 'Catalog' },
    { path: '/calendar', icon: Calendar, label: 'পঞ্জিকা', enLabel: 'Calendar' },
    { path: '/directory', icon: MapPin, label: 'ঠিকানা', enLabel: 'Directory' },
  ];

  return (
    <div className="min-h-screen bg-[#0E240D] pb-20 font-sans">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-[320px] bg-white z-[101] shadow-2xl flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="bg-green-800 p-6 text-white">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-green-900 font-bold text-xl">
                    I
                  </div>
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {user ? (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{user.phoneNumber || 'কৃষক বন্ধু'}</h3>
                      <p className="text-xs text-green-200">ভেরিফাইড প্রোফাইল</p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-bold text-lg mb-1">স্বাগতম, অতিথি</h3>
                    <p className="text-xs text-green-200 mb-4">সব সুবিধা পেতে লগইন করুন</p>
                    <Link 
                      to="/login"
                      onClick={() => setIsSidebarOpen(false)}
                      className="inline-block bg-yellow-400 text-green-900 px-4 py-1.5 rounded-lg font-bold text-xs"
                    >
                      লগইন করুন
                    </Link>
                  </div>
                )}
              </div>

              {/* Sidebar Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Personalization Section */}
                <section>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-2">পার্সোনালাইজেশন (Personalization)</h4>
                  <Link 
                    to="/personalization"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100 group active:scale-95 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-700 text-white rounded-xl flex items-center justify-center shadow-md">
                        <Settings className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-green-900 text-sm">পার্সোনাল ড্যাশবোর্ড</h5>
                        <p className="text-[10px] text-green-700">অ্যাপটি আপনার মতো সাজান</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-green-700 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </section>

                {/* Main Menu */}
                <section>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-2">প্রধান মেনু</h4>
                  <div className="space-y-1">
                    {navItems.map((item) => (
                      <Link 
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`flex items-center gap-4 p-3 rounded-xl font-bold text-sm transition-all ${
                          location.pathname === item.path 
                          ? 'bg-slate-100 text-green-700' 
                          : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </section>

                {/* Others */}
                <section>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-2">অন্যান্য</h4>
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-4 p-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50">
                      <ShieldCheck className="w-5 h-5" />
                      প্রাইভেসি পলিসি
                    </button>
                    <button className="w-full flex items-center gap-4 p-3 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50">
                      <Info className="w-5 h-5" />
                      আমাদের সম্পর্কে
                    </button>
                  </div>
                </section>
              </div>

              {/* Sidebar Footer */}
              {user && (
                <div className="p-4 border-t border-slate-100">
                  <button 
                    onClick={() => {
                      handleLogout();
                      setIsSidebarOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl font-bold text-sm active:scale-95 transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                    লগআউট করুন
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-[#1B3C1A] text-white p-4 sticky top-0 z-50 border-b border-green-800/50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="text-center">
            <h1 className="text-xl font-bold tracking-tight">ইনতেফা কৃষি সেবা</h1>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#1B3C1A]"></span>
            </button>
            {auth.currentUser ? (
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 opacity-50" />
              </button>
            ) : (
              <Link 
                to="/login"
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                title="Login"
              >
                <User className="w-5 h-5 opacity-50" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-1 z-50">
        <div className="max-w-md mx-auto flex justify-around items-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex flex-col items-center p-2 transition-colors ${
                  isActive ? 'text-green-700' : 'text-slate-400'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'fill-green-700/10' : ''}`} />
                <span className="text-[10px] mt-1 font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
