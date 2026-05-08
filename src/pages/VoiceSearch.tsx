import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import VoiceSearchChat from '../components/VoiceSearchChat';

export default function VoiceSearch() {
  return (
    <div className="fixed inset-0 bg-slate-50 flex flex-col">
      <div className="absolute top-6 left-6 z-10">
        <Link to="/" className="p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-sm flex items-center justify-center hover:bg-white transition-all">
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </Link>
      </div>
      
      <div className="flex-1 flex justify-center">
        <VoiceSearchChat fullPage={true} />
      </div>
    </div>
  );
}
