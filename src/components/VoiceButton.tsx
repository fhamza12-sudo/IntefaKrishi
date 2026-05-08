import React, { useState } from 'react';
import { Volume2, Loader2 } from 'lucide-react';
import { speakText } from '../services/gemini';

interface VoiceButtonProps {
  text: string;
  className?: string;
}

export default function VoiceButton({ text, className = "" }: VoiceButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleSpeak = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const audioUrl = await speakText(text);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.play();
      }
    } catch (error) {
      console.error("Speech error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handleSpeak}
      className={`p-2 rounded-full bg-yellow-400 text-green-900 hover:bg-yellow-500 transition-colors ${className}`}
      aria-label="শুনুন (Listen)"
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Volume2 className="w-5 h-5" />}
    </button>
  );
}
