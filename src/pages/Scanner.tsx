import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, CheckCircle2, AlertCircle, Volume2 } from 'lucide-react';
import { identifyPest } from '../services/gemini';
import VoiceButton from '../components/VoiceButton';
import { motion, AnimatePresence } from 'motion/react';

import VoiceOver from '../components/VoiceOver';

export default function Scanner() {
  const [images, setImages] = useState<string[]>([]);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            setImages(prev => [...prev, ...newImages].slice(0, 3));
          }
        };
        reader.readAsDataURL(file as Blob);
      });
    }
  };

  const startScan = async () => {
    if (images.length === 0) return;
    setScanning(true);
    setResult(null);
    try {
      const data = await identifyPest(images);
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult({ error: "স্ক্যান করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" });
    } finally {
      setScanning(false);
    }
  };

  const reset = () => {
    setImages([]);
    setResult(null);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <VoiceOver text="পোকামাকড় স্ক্যানার। ফসলের তিনটি পরিষ্কার ছবি তুলুন।" />
      <div className="text-center">
        <h2 className="text-2xl font-bold text-green-800">পোকামাকড় স্ক্যানার</h2>
        <p className="text-slate-500 text-sm">ফসলের ৩টি ছবি তুলুন (Take 3 photos)</p>
      </div>

      {/* Camera Preview / Upload */}
      <div className="grid grid-cols-3 gap-2 h-40">
        {[0, 1, 2].map((i) => (
          <div 
            key={i} 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center bg-slate-50 overflow-hidden cursor-pointer"
          >
            {images[i] ? (
              <img src={images[i]} alt="Crop" className="w-full h-full object-cover" />
            ) : (
              <Camera className="text-slate-400 w-8 h-8" />
            )}
          </div>
        ))}
      </div>

      <input 
        type="file" 
        accept="image/*" 
        multiple 
        ref={fileInputRef} 
        onChange={handleCapture} 
        className="hidden" 
      />

      <div className="flex gap-3">
        <button 
          onClick={startScan}
          disabled={images.length === 0 || scanning}
          className={`flex-1 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all ${
            images.length === 0 || scanning 
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
            : 'bg-green-700 text-white hover:bg-green-800 active:scale-95'
          }`}
        >
          {scanning ? (
            <>
              <RefreshCw className="w-6 h-6 animate-spin" />
              স্ক্যান হচ্ছে...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-6 h-6" />
              স্ক্যান শুরু করুন
            </>
          )}
        </button>
        
        {images.length > 0 && (
          <button 
            onClick={reset}
            className="p-4 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200"
          >
            <RefreshCw className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Results Section */}
      <AnimatePresence>
        {result && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 shadow-xl border border-green-100 relative"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-red-600">{result.banglaName}</h3>
                <p className="text-xs text-slate-400 uppercase tracking-widest">{result.name}</p>
              </div>
              <VoiceButton text={`${result.banglaName}। ${result.description}। সমাধান: ${result.solution}`} />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-slate-800 text-sm mb-1">বিবরণ (Description):</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{result.description}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                <h4 className="font-bold text-green-800 text-sm mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  সমাধান (Solution):
                </h4>
                <p className="text-green-700 text-sm leading-relaxed mb-3">{result.solution}</p>
                
                <div className="flex flex-wrap gap-2">
                  {result.products?.map((p: string, i: number) => (
                    <span key={i} className="bg-green-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 flex gap-3 items-start">
        <AlertCircle className="text-yellow-600 w-6 h-6 flex-shrink-0" />
        <p className="text-xs text-yellow-800 leading-tight">
          <strong>পরামর্শ:</strong> সঠিক ফলাফলের জন্য দিনের আলোতে পরিষ্কার ছবি তুলুন। কোনো সন্দেহ থাকলে আপনার নিকটস্থ ইনতেফা ডিলারের সাথে যোগাযোগ করুন।
        </p>
      </div>
    </div>
  );
}
