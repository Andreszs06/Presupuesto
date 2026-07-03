import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  X, 
  Send, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare,
  Sparkles,
  Camera,
  Mic,
  Paperclip,
  Trash2,
  Square
} from 'lucide-react';
import { Expense, Category } from '../types';

interface FilePart {
  data: string; // base64
  mimeType: string;
  preview?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isFunctionCall?: boolean;
  files?: FilePart[];
}

interface AssistantDrawerProps {
  onRegisterExpense: (expense: Omit<Expense, 'id' | 'type'>) => void;
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  availableBalance: number;
}

export const AssistantDrawer: React.FC<AssistantDrawerProps> = ({ 
  onRegisterExpense, 
  isOpen, 
  onClose,
  userName = "Andrés",
  availableBalance
}) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: `¡Hola ${userName}! Soy tu asistente financiero. Puedo ayudarte a registrar tus gastos por texto, audio o imagen (tickets/recibos).` 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingFiles, setPendingFiles] = useState<FilePart[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<BlobPart[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setPendingFiles(prev => [...prev, {
          data: base64String,
          mimeType: file.type,
          preview: file.type.startsWith('image/') ? reader.result as string : undefined
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = (reader.result as string).split(',')[1];
          setPendingFiles(prev => [...prev, {
            data: base64String,
            mimeType: 'audio/webm',
          }]);
        };
        reader.readAsDataURL(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setError("No se pudo acceder al micrófono.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && pendingFiles.length === 0) || isLoading) return;

    const userMessage: Message = { 
      role: 'user', 
      content: input,
      files: pendingFiles.length > 0 ? pendingFiles : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setPendingFiles([]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, userMessage],
          context: {
            userName,
            availableBalance,
            currentDate: new Date().toISOString().split('T')[0]
          }
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.status === 429) {
          throw new Error('He alcanzado mi límite de mensajes por ahora. Intenta de nuevo más tarde.');
        } else if (data.status === 503) {
          throw new Error('El asistente está muy solicitado en este momento. Por favor, intenta de nuevo en un minuto.');
        } else {
          throw new Error(data.error || 'Ocurrió un error inesperado.');
        }
      }

      if (data.functionCalls && data.functionCalls.length > 0) {
        for (const call of data.functionCalls) {
          if (call.name === 'registerExpense') {
            const { amount, date, description, category } = call.args;
            onRegisterExpense({
              amount: Number(amount),
              date,
              description,
              category: category as Category
            });
          }
        }
      }
      
      if (data.content) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.content,
          isFunctionCall: data.functionCalls?.length > 0
        }]);
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0D1117] border-l border-white/5 z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5B3DF5] flex items-center justify-center shadow-lg shadow-[#5B3DF5]/20">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">Asistente Inteligente</h2>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">En línea</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'user' ? 'bg-white/10' : 'bg-[#5B3DF5]/10 border border-[#5B3DF5]/20'
                    }`}>
                      {msg.role === 'user' ? <MessageSquare className="w-4 h-4 text-gray-400" /> : <Sparkles className="w-4 h-4 text-[#5B3DF5]" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-[#5B3DF5] text-white font-medium rounded-tr-none' 
                        : 'bg-white/[0.03] border border-white/5 text-gray-300 rounded-tl-none'
                    }`}>
                      {msg.files && msg.files.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {msg.files.map((file, fIdx) => (
                            <div key={fIdx} className="relative">
                              {file.mimeType.startsWith('image/') ? (
                                <img 
                                  src={file.preview || `data:${file.mimeType};base64,${file.data}`} 
                                  alt="Adjunto" 
                                  className="w-32 h-32 object-cover rounded-lg border border-white/10"
                                />
                              ) : (
                                <div className="w-24 h-24 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                                  <Mic className="w-8 h-8 text-gray-400" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {msg.content}
                      {msg.isFunctionCall && (
                        <div className="mt-2 flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-400/10 px-2 py-1 rounded-md w-fit">
                          <CheckCircle2 className="w-3 h-3" />
                          Gasto registrado
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-[85%] items-start">
                    <div className="w-8 h-8 rounded-lg bg-[#5B3DF5]/10 border border-[#5B3DF5]/20 flex items-center justify-center">
                      <Loader2 className="w-4 h-4 text-[#5B3DF5] animate-spin" />
                    </div>
                    <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl rounded-tl-none">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-gray-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-gray-600 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-gray-600 rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex justify-center"
                >
                  <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-start gap-3 max-w-[90%]">
                    <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-rose-200 font-medium">{error}</p>
                      <button 
                        onClick={handleSend}
                        className="text-[10px] font-bold text-rose-500 uppercase tracking-widest mt-2 hover:underline"
                      >
                        Reintentar
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-white/[0.01] border-t border-white/5">
              {pendingFiles.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-4">
                  {pendingFiles.map((file, idx) => (
                    <div key={idx} className="relative group">
                      {file.preview ? (
                        <img src={file.preview} alt="Vista previa" className="w-16 h-16 object-cover rounded-lg border border-white/10" />
                      ) : (
                        <div className="w-16 h-16 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                          <Mic className="w-6 h-6 text-[#5B3DF5]" />
                        </div>
                      )}
                      <button 
                        onClick={() => setPendingFiles(prev => prev.filter((_, i) => i !== idx))}
                        className="absolute -top-2 -right-2 p-1 bg-rose-500 rounded-full text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              <div className="flex items-center gap-2 mb-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  multiple 
                  accept="image/*,audio/*" 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"
                  title="Adjuntar imagen o recibo"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"
                  title="Usar cámara"
                >
                  <Camera className="w-5 h-5" />
                </button>
                <button 
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`p-3 rounded-xl transition-all ${
                    isRecording 
                      ? 'bg-rose-500 text-white animate-pulse' 
                      : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                  }`}
                  title={isRecording ? "Detener grabación" : "Grabar nota de voz"}
                >
                  {isRecording ? <Square className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
              </div>

              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Dime un gasto para registrar..."
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-4 pr-12 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#5B3DF5]/50 transition-all"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 bg-[#5B3DF5] hover:bg-[#4a32c8] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white transition-all shadow-lg shadow-[#5B3DF5]/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[10px] text-gray-600 text-center mt-4 font-medium uppercase tracking-widest">
                Presiona Enter para enviar
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
