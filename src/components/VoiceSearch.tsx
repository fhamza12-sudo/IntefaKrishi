import React, { useState } from 'react';
import { Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import VoiceSearchChat from './VoiceSearchChat';

export default function VoiceSearch() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button 
        onClick={() => setShowModal(true)}
        className="flex flex-col items-center space-y-2 group"
      >
        <div className="w-16 h-16 bg-[#D4A017] rounded-full flex items-center justify-center text-green-900 shadow-xl group-active:scale-90 transition-all">
          <Mic className="w-8 h-8" />
        </div>
        <span className="text-white font-bold">ভয়েস সার্চ</span>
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
              className="relative w-full max-w-lg"
            >
              <VoiceSearchChat onClose={() => setShowModal(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
