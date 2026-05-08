import React, { useState, useEffect } from 'react';
import { Phone, Lock, ArrowRight, MapPin, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { auth, localApi } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Auth({ onLogin }: { onLogin: (user: any) => void }) {
  const navigate = useNavigate();
  const [step, setStep] = useState<'phone' | 'otp' | 'gps'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<any>(null);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  const handleResendOtp = () => {
    setResendTimer(30);
    // In a real app, this would trigger an API call to resend OTP
  };

  const handleSkipAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use mock sign in
      const result = await auth.signInWithGoogle();
      onLogin(result.user);
      setStep('gps');
    } catch (err: any) {
      console.error("Auth error", err);
      setError("লগইন ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Simulate sending OTP
    setTimeout(() => {
      setStep('otp');
      setLoading(false);
    }, 1500);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Simulate verification
    setTimeout(async () => {
      const result = await auth.signInWithGoogle(); // Just use the same mock for now
      onLogin(result.user);
      setStep('gps');
      setLoading(false);
    }, 1500);
  };

  const fetchGps = async () => {
    setLoading(true);
    const finalizeLogin = async (coords: any) => {
      const user = auth.currentUser;
      if (!user) return;

      try {
        // Just navigate for now, points and other data will be handled by API
        onLogin(user);
        navigate('/');
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        finalizeLogin(position.coords);
      }, (error) => {
        console.error(error);
        finalizeLogin({ latitude: 24.8481, longitude: 89.3730 });
      });
    } else {
      finalizeLogin({ latitude: 24.8481, longitude: 89.3730 });
    }
  };

  return (
    <div className="min-h-screen bg-green-800 flex items-center justify-center p-6 relative">
      <button 
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>
      <div id="recaptcha-container"></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center text-green-900 font-bold text-4xl mx-auto mb-4 shadow-lg">
            I
          </div>
          <h1 className="text-2xl font-bold text-green-800">ইনতেফা কৃষি সেবা</h1>
          <p className="text-slate-500 text-sm">আপনার কৃষি বন্ধু (Your Agri Friend)</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">মোবাইল নম্বর (Phone Number)</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="tel" 
                  required
                  placeholder="01XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>ওটিপি পাঠান (Send OTP) <ArrowRight /></>}
            </button>

            <div className="pt-4 border-t border-slate-100">
              <button 
                type="button"
                onClick={handleSkipAuth}
                disabled={loading}
                className="w-full py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                গেস্ট হিসেবে প্রবেশ করুন (Enter as Guest)
              </button>
            </div>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">ওটিপি কোড (OTP Code)</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="text" 
                  required
                  maxLength={6}
                  placeholder="XXXXXX"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all text-center text-2xl tracking-[0.5em]"
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-green-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>যাচাই করুন (Verify)</>}
            </button>
            
            <div className="flex flex-col gap-3">
              <button 
                type="button"
                onClick={handleResendOtp}
                disabled={loading || resendTimer > 0}
                className={`w-full text-sm font-bold transition-all ${
                  resendTimer > 0 ? 'text-slate-300' : 'text-green-600 hover:text-green-700'
                }`}
              >
                {resendTimer > 0 ? `ওটিপি পুনরায় পাঠান (${resendTimer}s)` : 'ওটিপি পুনরায় পাঠান (Resend OTP)'}
              </button>
              
              <button 
                type="button"
                onClick={() => setStep('phone')}
                className="w-full text-slate-400 text-sm font-bold hover:text-slate-600 transition-all"
              >
                নম্বর পরিবর্তন করুন (Change Number)
              </button>
            </div>
          </form>
        )}

        {step === 'gps' && (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className={`w-10 h-10 ${loading ? 'animate-bounce' : ''}`} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">আপনার অবস্থান</h3>
              <p className="text-slate-500 text-sm">সঠিক আবহাওয়া ও বাজার দরের জন্য জিপিএস অন করুন।</p>
            </div>
            
            {location ? (
              <div className="bg-green-50 p-4 rounded-2xl border border-green-100 text-green-700 font-bold">
                অবস্থান পাওয়া গেছে! (Location Found)
              </div>
            ) : (
              <button 
                onClick={fetchGps}
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>অবস্থান নিশ্চিত করুন (Get Location)</>}
              </button>
            )}
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-[10px] text-slate-400 leading-relaxed">
            This site is protected by reCAPTCHA and the Google 
            <a href="https://policies.google.com/privacy" className="hover:underline mx-1">Privacy Policy</a> and 
            <a href="https://policies.google.com/terms" className="hover:underline mx-1">Terms of Service</a> apply.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
