import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Upload } from 'lucide-react';

export default function Hero({ onStartAnalysis, onUploadReport }) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-purple blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-sm font-medium text-brand-blue mb-6">
            ✨ Next Generation Telemedicine
          </span>
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="block text-white">AI-Powered Specialist Access</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            for Faster Healthcare
          </span>
        </motion.h1>

        <motion.p 
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Get the right specialist faster using AI that understands your symptoms, medical history, and reports. 
          Designed for accessibility in Tier-2 and Tier-3 cities with multilingual voice support.
        </motion.p>

        <motion.div 
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button 
            onClick={onStartAnalysis}
            className="flex items-center justify-center gap-2 group px-8 py-4 text-base font-semibold rounded-xl text-white bg-brand-blue hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all"
          >
            <Activity className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Start Health Analysis
          </button>
          <button 
            onClick={onUploadReport}
            className="flex items-center justify-center gap-2 group px-8 py-4 text-base font-semibold rounded-xl text-slate-200 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:text-white transition-all"
          >
            <Upload className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            Upload Medical Report
          </button>
        </motion.div>
      </div>
    </section>
  );
}
