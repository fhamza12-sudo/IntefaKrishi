import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2, MessageSquare, Volume2, X, Send, User, Bot, RefreshCw, Info, ExternalLink, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { speakText, createDiagnosticChat } from '../services/gemini';

interface VoiceSearchChatProps {
  onClose?: () => void;
  fullPage?: boolean;
}

export default function VoiceSearchChat({ onClose, fullPage = false }: VoiceSearchChatProps) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string, suggestions?: string[] }[]>([]);
  const recognitionRef = useRef<any>(null);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'bn-BD';

      recognitionRef.current.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        processWithAI(text);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript("");
      setIsListening(true);
      recognitionRef.current.start();
      
      if (!chatRef.current) {
        chatRef.current = createDiagnosticChat();
      }
    } else {
      alert("আপনার ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না।");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const processWithAI = async (text: string) => {
    if (!text.trim()) return;
    
    setIsProcessing(true);
    setMessages(prev => [...prev, { role: 'user', text }]);

    try {
      if (!chatRef.current) {
        chatRef.current = createDiagnosticChat();
      }

      const result = await chatRef.current.sendMessage({ message: text });
      let aiText = result.text || "দুঃখিত, আমি বুঝতে পারিনি।";
      
      // Extract suggestions
      let suggestions: string[] = [];
      const suggestionsMatch = aiText.match(/---SUGGESTIONS_START---([\s\S]*?)---SUGGESTIONS_END---/);
      if (suggestionsMatch) {
        suggestions = suggestionsMatch[1].split(',').map(s => s.trim().replace(/^\[|\]$/g, '')).filter(Boolean);
        // Remove suggestions block from visible text
        aiText = aiText.replace(/---SUGGESTIONS_START---[\s\S]*?---SUGGESTIONS_END---/, '').trim();
      }

      setMessages(prev => [...prev, { role: 'bot', text: aiText, suggestions }]);
      
      // Auto-speak the response (without the formatting tags)
      const speakableText = aiText.replace(/---PRODUCT_START---[\s\S]*?---PRODUCT_END---/g, '').trim();
      const audioUrl = await speakText(speakableText);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audio.play();
      }
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "দুঃখিত, একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।" }]);
    } finally {
      setIsProcessing(false);
      setTranscript("");
    }
  };

  const resetChat = () => {
    chatRef.current = null;
    setMessages([]);
    setTranscript("");
  };

  const QUICK_SUGGESTIONS = [
    "ধানের পাতা হলুদ হয়ে যাচ্ছে",
    "বেগুনের ডগা পচা রোগ",
    "আমের মুকুল ঝরে যাচ্ছে",
    "গাছে পোকা লেগেছে"
  ];

  const handleSuggestionClick = (suggestion: string) => {
    processWithAI(suggestion);
  };

  const [inputText, setInputText] = useState("");

  const handleSendText = () => {
    if (inputText.trim()) {
      processWithAI(inputText);
      setInputText("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendText();
    }
  };

  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const parseMessage = (text: string) => {
    const parts = [];
    const productRegex = /---PRODUCT_START---([\s\S]*?)---PRODUCT_END---/g;
    let lastIndex = 0;
    let match;

    while ((match = productRegex.exec(text)) !== null) {
      // Add text before the product block
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
      }

      // Parse product details
      const content = match[1];
      const name = content.match(/নাম:\s*(.*)/)?.[1] || "";
      const works = content.match(/কাজ:\s*(.*)/)?.[1] || "";
      const dose = content.match(/মাত্রা:\s*(.*)/)?.[1] || "";
      const app = content.match(/প্রয়োগ:\s*(.*)/)?.[1] || "";

      parts.push({
        type: 'product',
        content: { name, works, dose, app }
      });

      lastIndex = productRegex.lastIndex;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.substring(lastIndex) });
    }

    return parts.length > 0 ? parts : [{ type: 'text', content: text }];
  };

  return (
    <div className={`relative w-full max-w-lg bg-slate-50 overflow-hidden flex flex-col ${fullPage ? 'h-full' : 'rounded-[32px] shadow-2xl max-h-[90vh]'}`}>
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">ইনতেফা কৃষি সেবা</h3>
            <p className="text-xs text-green-600 font-medium">অনলাইন (রোগ নির্ণয় মোড)</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={resetChat}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
            title="রিসেট চ্যাট"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          {onClose && (
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[300px]"
      >
        {messages.length === 0 && !isListening && !isProcessing && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 py-10">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <p className="text-slate-800 font-bold">আপনার ফসলের সমস্যা সম্পর্কে বলুন</p>
              <p className="text-sm text-slate-500">আমি আপনাকে সঠিক সমাধান খুঁজে পেতে সাহায্য করব।</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
              {QUICK_SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(s)}
                  className="p-3 text-xs bg-white border border-slate-200 rounded-xl text-slate-600 hover:border-green-500 hover:text-green-600 transition-all text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            {msg.role === 'user' ? (
              <div className="max-w-[85%] p-4 rounded-2xl shadow-sm bg-green-600 text-white rounded-tr-none">
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            ) : (
              <div className="space-y-3 w-full max-w-[90%]">
                {parseMessage(msg.text).map((part, idx) => (
                  part.type === 'text' ? (
                    part.content.trim() && (
                      <div key={idx} className="p-4 rounded-2xl shadow-sm bg-white text-slate-800 rounded-tl-none border border-slate-100">
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{part.content.trim()}</p>
                      </div>
                    )
                  ) : (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white border-2 border-green-100 rounded-2xl overflow-hidden shadow-sm hover:border-green-500 transition-all cursor-pointer group"
                      onClick={() => setSelectedProduct(part.content)}
                    >
                      <div className="bg-green-50 px-4 py-2 border-b border-green-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-green-700 uppercase tracking-wider">ইনতেফা পণ্য</span>
                        <Eye className="w-4 h-4 text-green-400 group-hover:text-green-600 transition-colors" />
                      </div>
                      <div className="p-4 space-y-3">
                        <div>
                          <h4 className="text-lg font-bold text-slate-900 mb-1">{part.content.name}</h4>
                          <div className="h-1 w-12 bg-green-500 rounded-full" />
                        </div>
                        
                        <div className="grid gap-3">
                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                              <Info className="w-4 h-4 text-blue-500" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold">কাজ</p>
                              <p className="text-sm text-slate-700">{part.content.works}</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                              <RefreshCw className="w-4 h-4 text-orange-500" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold">মাত্রা</p>
                              <p className="text-sm text-slate-700">{part.content.dose}</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                              <ExternalLink className="w-4 h-4 text-purple-500" />
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold">প্রয়োগ পদ্ধতি</p>
                              <p className="text-sm text-slate-700">{part.content.app}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                ))}

                {/* Suggestions chips */}
                {i === messages.length - 1 && msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2 w-full">
                    {msg.suggestions.map((suggestion, sIdx) => (
                      <motion.button
                        key={sIdx}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1 * sIdx }}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="px-4 py-2 bg-white border border-green-200 text-green-700 text-xs font-bold rounded-full hover:bg-green-50 hover:border-green-500 transition-all shadow-sm flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" />
                        {suggestion}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ))}

        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-green-600" />
              <span className="text-sm text-slate-500">চিন্তা করছি...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-100">
        <div className="flex flex-col space-y-4">
          {isListening && (
            <div className="flex items-center justify-center gap-3 px-4 py-2 bg-red-50 text-red-600 rounded-full animate-pulse self-center">
              <div className="w-2 h-2 bg-red-600 rounded-full" />
              <span className="text-xs font-bold">শুনছি...</span>
            </div>
          )}
          
          {transcript && (
            <p className="text-sm text-slate-500 italic text-center">"{transcript}"</p>
          )}

          <div className="flex items-center gap-2 w-full">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="এখানে লিখুন..."
                className="w-full pl-4 pr-12 py-4 bg-slate-100 border-none rounded-2xl text-sm focus:ring-2 focus:ring-green-500 transition-all outline-none"
              />
              <button 
                onClick={handleSendText}
                disabled={!inputText.trim() || isProcessing}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-green-600 disabled:text-slate-300 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            <button 
              onClick={isListening ? stopListening : startListening}
              disabled={isProcessing}
              className={`p-4 rounded-2xl font-bold flex items-center justify-center transition-all ${
                isListening 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-200' 
                  : 'bg-green-700 text-white shadow-lg shadow-green-200 hover:bg-green-800'
              }`}
              title={isListening ? "বন্ধ করুন" : "কথা বলুন"}
            >
              {isListening ? (
                <Square className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Product Photo Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white rounded-3xl overflow-hidden max-w-md w-full shadow-2xl"
            >
              <div className="relative aspect-square bg-slate-100">
                <img 
                  src={`https://picsum.photos/seed/${selectedProduct.name}/800/800`}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedProduct.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{selectedProduct.works}</p>
                <div className="mt-6 flex gap-3">
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-200"
                  >
                    ঠিক আছে
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
