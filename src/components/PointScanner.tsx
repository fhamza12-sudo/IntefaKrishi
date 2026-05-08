import React, { useState, useEffect } from 'react';
import { QrCode, Camera, Loader2, CheckCircle2, AlertCircle, X, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, localApi } from '../firebase';

export default function PointScanner() {
  const [showModal, setShowModal] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; points?: number } | null>(null);
  const user = auth.currentUser;

  const simulateScan = async () => {
    if (!user) {
      alert("পয়েন্ট যোগ করতে লগইন করুন।");
      return;
    }

    setScanning(true);
    setResult(null);

    // Simulate finding a QR code
    const mockQrId = "INTF-" + Math.floor(Math.random() * 1000000);
    const mockBatch = "B-" + Math.floor(Math.random() * 100);

    // Wait for simulation
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const pointsToAdd = 50;
      const data = await localApi.scanQr(mockQrId, mockBatch, user.uid, pointsToAdd);

      if (data.error) {
        setResult({
          success: false,
          message: data.error === 'Duplicate QR' 
            ? "এই কিউআর কোডটি ইতিমধ্যে ব্যবহার করা হয়েছে।" 
            : "স্ক্যান করতে সমস্যা হয়েছে।"
        });
      } else {
        setResult({
          success: true,
          message: `অভিনন্দন! আপনি ${pointsToAdd} পয়েন্ট পেয়েছেন।`,
          points: pointsToAdd
        });
      }
    } catch (error) {
      console.error("Scan error", error);
      setResult({
        success: false,
        message: "স্ক্যান করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।"
      });
    } finally {
      setScanning(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setShowModal(true)}
        className="flex flex-col items-center space-y-2 group"
      >
        <div className="w-16 h-16 bg-[#D4A017] rounded-full flex items-center justify-center text-green-900 shadow-xl group-active:scale-90 transition-all">
          <QrCode className="w-8 h-8" />
        </div>
        <span className="text-white font-bold">পয়েন্ট স্ক্যান করুন</span>
      </button>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-green-800 flex items-center gap-2">
                    <QrCode className="w-5 h-5" /> পয়েন্ট স্ক্যানার
                  </h3>
                  <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="flex flex-col items-center justify-center py-10 space-y-6">
                  {scanning ? (
                    <div className="relative">
                      <div className="w-48 h-48 border-4 border-green-600 rounded-3xl flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-green-600/10 animate-pulse" />
                        <div className="w-full h-1 bg-green-600 absolute top-0 animate-[scan_2s_infinite]" />
                        <Camera className="w-12 h-12 text-green-600 opacity-50" />
                      </div>
                      <p className="mt-4 text-sm font-bold text-green-600 animate-pulse text-center">স্ক্যান করা হচ্ছে...</p>
                    </div>
                  ) : result ? (
                    <div className="text-center space-y-4">
                      <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${result.success ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {result.success ? <CheckCircle2 className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />}
                      </div>
                      <div className="space-y-1">
                        <h4 className={`text-xl font-bold ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                          {result.success ? "সফল হয়েছে!" : "ব্যর্থ হয়েছে"}
                        </h4>
                        <p className="text-sm text-slate-500">{result.message}</p>
                      </div>
                      {result.success && (
                        <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full inline-block font-bold text-sm">
                          +{result.points} পয়েন্ট যোগ হয়েছে
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center space-y-6">
                      <div className="w-48 h-48 border-4 border-dashed border-slate-200 rounded-3xl flex items-center justify-center">
                        <QrCode className="w-20 h-20 text-slate-200" />
                      </div>
                      <p className="text-sm text-slate-500">পণ্যের কিউআর কোডটি ক্যামেরার সামনে ধরুন</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  {!scanning && (
                    <button 
                      onClick={simulateScan}
                      className="flex-1 py-4 bg-green-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      <Camera className="w-5 h-5" /> স্ক্যান শুরু করুন
                    </button>
                  )}
                  {result && (
                    <button 
                      onClick={() => setResult(null)}
                      className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold active:scale-95 transition-all"
                    >
                      আবার চেষ্টা করুন
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          50% { top: 100%; }
          100% { top: 0; }
        }
      `}</style>
    </>
  );
}
