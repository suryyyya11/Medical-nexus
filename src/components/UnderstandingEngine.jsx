import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ArrowLeft, Loader2, AlertTriangle, CheckCircle2, Stethoscope, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

// ============================================================================
// OpenRouter API Configuration
// ============================================================================
const OPENROUTER_API_KEY = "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";
const OPENROUTER_MODEL = "google/gemini-2.0-flash-001";
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

export default function UnderstandingEngine() {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    symptoms: '',
    duration: '',
    history: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.symptoms) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const prompt = `You are an expert medical diagnostic AI for Health Nexus. Analyze the following patient data and provide a detailed structured report.

Data:
Age: ${formData.age}
Gender: ${formData.gender}
Symptoms: ${formData.symptoms}
Duration: ${formData.duration}
Brief History: ${formData.history}

Return the response in a structured report format including:
1. **Preliminary Analysis**: What's happening?
2. **Possible Conditions**: 2-3 most likely conditions with confidence levels.
3. **Recommended Specialist**: Which doctor to see?
4. **Immediate Actions**: What to do now (OTC meds, rest, etc.)?
5. **Warning Signs (Red Flags)**: When to seek emergency care.

Important: Start with a loud disclaimer that this is AI-generated and not a final diagnosis.`;

    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "Health Nexus Engine",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: OPENROUTER_MODEL,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || "AI Request failed");
      }

      const data = await response.json();
      setResult(data.choices[0].message.content);
    } catch (err) {
      console.error("Engine Error Detail:", err);
      setError(`Analysis Failed: ${err.message || "Unknown error"}. Check console for details.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link to="/features" className="inline-flex items-center gap-2 text-slate-400 hover:text-brand-blue mb-8 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Features
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 flex items-center justify-center text-brand-blue shadow-lg shadow-blue-500/10">
            <Brain className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">AI Health Understanding Engine</h1>
            <p className="text-slate-400 mt-1">Smart symptom analysis & diagnostic assistance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-effect rounded-2xl p-6 border border-slate-800">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Info className="w-4 h-4 text-brand-blue" />
                Describe Your Condition
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Age</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 25"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-blue/50 transition-colors"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Gender</label>
                    <select 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-blue/50 transition-colors"
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Symptoms</label>
                  <textarea 
                    rows="4"
                    placeholder="Describe what you're feeling..."
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-blue/50 transition-colors resize-none"
                    value={formData.symptoms}
                    onChange={(e) => setFormData({...formData, symptoms: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Duration</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 2 days"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-blue/50 transition-colors"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Medical History (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Diabetic, High BP"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:border-brand-blue/50 transition-colors"
                    value={formData.history}
                    onChange={(e) => setFormData({...formData, history: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isLoading || !formData.symptoms}
                  className="w-full bg-brand-blue hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Stethoscope className="w-5 h-5" />
                      Generate Health Report
                    </>
                  )}
                </button>
              </form>
            </div>
            
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
              <p className="text-xs text-yellow-500 leading-relaxed font-medium">
                Note: This tool uses advanced AI to analyze patterns. It is meant for informational purposes only and does not replace professional medical advice.
              </p>
            </div>
          </motion.div>

          {/* Results Section */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!result && !isLoading && !error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 glass-effect rounded-2xl border border-dashed border-slate-700"
                >
                  <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 text-slate-400">
                    <Stethoscope className="w-10 h-10 opacity-20" />
                  </div>
                  <h3 className="text-xl font-medium text-slate-300 mb-2">Ready for Analysis</h3>
                  <p className="text-slate-500 text-sm max-w-xs">Enter your symptoms to receive an instant AI-powered health understanding report.</p>
                </motion.div>
              )}

              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-12 glass-effect rounded-2xl border border-slate-800"
                >
                  <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 border-4 border-brand-blue/10 rounded-full" />
                    <div className="absolute inset-0 border-4 border-t-brand-blue rounded-full animate-spin" />
                    <div className="absolute inset-4 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue">
                      <Brain className="w-8 h-8 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2">Analyzing Symptoms</h3>
                  <p className="text-slate-400 text-sm">Consulting medical patterns in real-time...</p>
                </motion.div>
              )}

              {result && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-effect rounded-2xl p-8 border border-green-500/20"
                >
                  <div className="flex items-center gap-2 text-green-400 font-bold mb-6">
                    <CheckCircle2 className="w-5 h-5" />
                    AI Health Analysis Report
                  </div>
                  <div className="prose prose-invert max-w-none text-slate-300 prose-headings:text-white prose-strong:text-brand-blue whitespace-pre-wrap leading-relaxed text-sm">
                    {result}
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-800">
                    <Link 
                      to="/"
                      className="inline-block bg-slate-800 hover:bg-brand-blue text-white px-6 py-2 rounded-lg text-sm transition-colors"
                      onClick={() => window.scrollTo(0,0)}
                    >
                      Book Professional Consultation
                    </Link>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8 glass-effect rounded-2xl border border-red-500/20 text-center"
                >
                  <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">Analysis Failed</h3>
                  <p className="text-slate-400 mb-6">{error}</p>
                  <button 
                    onClick={handleSubmit}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg text-sm"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
