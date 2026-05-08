import React, { useEffect } from 'react';
import { speakText } from '../services/gemini';

export default function VoiceOver({ text }: { text: string }) {
  useEffect(() => {
    const playVoice = async () => {
      const audioUrl = await speakText(text);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.play();
      }
    };
    playVoice();
  }, [text]);

  return null;
}
