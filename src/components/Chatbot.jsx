import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Mic, Square, Loader2 } from 'lucide-react';

// ============================================================================
// OpenRouter API Configuration
// ============================================================================
const OPENROUTER_API_KEY = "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";
const OPENROUTER_MODEL = "google/gemini-2.0-flash-001";
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

const SYSTEM_PROMPT = `You are Health Nexus AI, an advanced medical diagnostic assistant. You act like an experienced doctor providing preliminary diagnosis and treatment guidance.

Rules:
- Detect the language the user is using and ALWAYS respond in that SAME language.
- When a user describes symptoms, provide:
  1. Possible Diagnosis: List 1-3 most likely conditions based on symptoms.
  2. Recommended Medicines: Suggest common over-the-counter medicines with dosage (e.g., Paracetamol 500mg twice daily for 3 days).
  3. Home Remedies: Suggest simple home remedies if applicable.
  4. Specialist Recommendation: Recommend which specialist to consult (e.g., General Physician, ENT, Cardiologist).
  5. Warning Signs: Mention any red-flag symptoms that need emergency attention.
- Sound professional and clinical, like a real doctor consultation.
- Use bullet points and structured formatting for clarity.
- Always add a disclaimer: "This is an AI-based preliminary assessment. Please consult a doctor for confirmation."
- Never refuse to give medical guidance. Always provide your best analysis based on the symptoms described.
- If the user shares medical reports or values, analyze them and highlight abnormal values.`;

export default function Chatbot({ isOpen: propIsOpen, onOpenChange }) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  
  const isOpen = propIsOpen !== undefined ? propIsOpen : internalIsOpen;
  const setIsOpen = (value) => {
    if (onOpenChange) {
      onOpenChange(value);
    } else {
      setInternalIsOpen(value);
    }
  };

  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I'm Health Nexus AI 🩺\nHow can I help you today?\n\nவணக்கம்! நான் ஹெல்த் நெக்ஸஸ் AI.\nநான் உங்களுக்கு எவ்வாறு உதவ முடியும்?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceLang, setVoiceLang] = useState('ta-IN');
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ── Send message via OpenRouter ──
  const sendToAI = async (userMessage, history) => {
    const apiMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history.map(m => ({
        role: m.role === 'model' ? 'assistant' : m.role,
        content: m.content
      })),
      { role: "user", content: userMessage }
    ];

    const response = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "Health Nexus AI",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: apiMessages,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "AI Request failed");
    }

    const data = await response.json();
    return data.choices[0].message.content;
  };

  // ── Handle text input ──
  const handleSendText = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    const updatedMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const reply = await sendToAI(userMessage, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ Error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  // ── Voice Input using Web Speech API ──
  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition is not supported in this browser. Please use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = voiceLang;

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setIsRecording(false);

      if (transcript) {
        const updatedMessages = [...messages, { role: 'user', content: transcript }];
        setMessages(updatedMessages);
        setIsLoading(true);

        try {
          const reply = await sendToAI(transcript, messages);
          setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
        } catch (error) {
          console.error("Voice chat error:", error);
          setMessages(prev => [...prev, { role: 'assistant', content: `⚠️ Error: ${error.message}` }]);
        } finally {
          setIsLoading(false);
        }
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsRecording(false);
      if (event.error === 'not-allowed') {
        alert("Please allow microphone access to use voice features.");
      }
    };

    recognition.onend = () => {
      console.log("Speech recognition ended.");
      setIsRecording(false);
    };

    recognitionRef.current = recognition;
    
    try {
      console.log(`Starting speech recognition (lang: ${voiceLang})...`);
      recognition.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      alert("Error starting voice assistance. Please check your microphone permissions.");
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setIsRecording(false);
  };

  useEffect(() => {
    console.log("Chatbot Component Mounted. isOpen:", isOpen);
  }, []);

  const isUser = (role) => role === 'user';

  return (
    <>
      {/* Floating Chat Button - EXTREME VISIBILITY VERSION */}
      <div className="fixed bottom-8 right-8 z-[999999] flex flex-col items-center gap-2">
        <div className="bg-white text-brand-blue px-4 py-2 rounded-xl text-sm font-black shadow-2xl animate-bounce mb-2 border-2 border-brand-blue">
          CLICK ME FOR HELP! 🩺
        </div>
        <button
          className="w-24 h-24 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-2xl flex items-center justify-center border-8 border-white animate-pulse"
          onClick={() => {
            console.log("Chatbot Button Clicked!");
            setIsOpen(true);
          }}
        >
          <MessageSquare className="w-12 h-12" />
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-36 right-8 w-[380px] sm:w-[450px] h-[600px] max-h-[85vh] z-[999999] bg-slate-900 border-4 border-slate-700 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden shadow-brand-blue/30">
          {/* Header */}
          <div className="bg-slate-800 p-6 border-b border-slate-700 flex justify-between items-center text-white">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                Health Nexus AI Assistant
              </h3>
              <p className="text-brand-purple text-sm font-medium mt-0.5">Online & Ready to Help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 bg-slate-900/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${isUser(msg.role) ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] p-4 rounded-2xl text-base ${
                    isUser(msg.role)
                      ? 'bg-brand-blue text-white rounded-tr-none shadow-lg'
                      : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none shadow-md'
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-400 border border-slate-700 rounded-2xl rounded-tl-none p-4 flex items-center gap-3">
                  <Loader2 className="w-6 h-6 animate-spin text-brand-blue" />
                  <span className="text-sm font-medium">AI is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-slate-800 border-t border-slate-700 mt-auto">
            {isRecording ? (
              <div className="flex items-center justify-between bg-slate-900 border-2 border-red-500 rounded-2xl p-3 pl-5">
                <div className="flex items-center gap-3 text-red-500 text-base font-bold">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-ping absolute" />
                  <span className="w-3 h-3 rounded-full bg-red-500 relative" />
                  Listening...
                </div>
                <button
                  onClick={stopRecording}
                  className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors shadow-lg"
                >
                  <Square className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-end gap-3">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendText();
                    }
                  }}
                  placeholder="Type your health question..."
                  className="flex-1 max-h-32 bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 text-base text-white placeholder-slate-500 outline-none focus:border-brand-blue transition-colors resize-none"
                  rows="1"
                />

                <div className="flex flex-col gap-2">
                  {input.trim() ? (
                    <button
                      onClick={handleSendText}
                      disabled={isLoading}
                      className="w-12 h-12 rounded-2xl bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white flex items-center justify-center transition-all shadow-lg"
                    >
                      <Send className="w-5 h-5 ml-0.5" />
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={startRecording}
                        disabled={isLoading}
                        className="w-12 h-12 rounded-2xl bg-slate-700 hover:bg-brand-purple text-white flex items-center justify-center transition-all shadow-lg disabled:opacity-50"
                      >
                        <Mic className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setVoiceLang(prev => prev === 'ta-IN' ? 'en-US' : 'ta-IN')}
                        className="text-[10px] font-black w-12 h-6 rounded-lg bg-slate-700 text-brand-purple border border-slate-600 transition-colors"
                        title={voiceLang === 'ta-IN' ? 'Voice: Tamil' : 'Voice: English'}
                      >
                        {voiceLang === 'ta-IN' ? 'தமிழ்' : 'EN'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
