import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, NavLink, Link } from 'react-router-dom';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import DoctorModal from './components/DoctorModal.jsx';
import Chatbot from './components/Chatbot.jsx';
import UnderstandingEngine from './components/UnderstandingEngine.jsx';

function App() {
  const [isDoctorModalOpen, setIsDoctorModalOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const fileInputRef = useRef(null);

  // Open chatbot when "Start Health Analysis" is clicked
  const handleStartAnalysis = () => {
    setIsChatbotOpen(true);
  };

  // Open file picker when "Upload Medical Report" is clicked
  const handleUploadReport = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Open chatbot and show the uploaded file name
      setIsChatbotOpen(true);
      alert(`Report "${file.name}" uploaded! The AI chatbot will now analyze it.`);
    }
    // Reset input so same file can be re-selected
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col overflow-x-hidden">
      {/* Hidden file input for report upload */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileSelected} 
        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
        className="hidden" 
      />

      {/* Navbar */}
      <nav className="fixed w-full z-50 glass-effect border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Health Nexus
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `text-sm font-medium transition-colors ${isActive ? 'text-brand-blue' : 'text-slate-300 hover:text-white'}`
                  }
                >
                  Home
                </NavLink>
                <NavLink 
                  to="/features" 
                  className={({ isActive }) => 
                    `text-sm font-medium transition-colors ${isActive ? 'text-brand-blue' : 'text-slate-300 hover:text-white'}`
                  }
                >
                  Features
                </NavLink>
              </div>
              <button 
                onClick={() => setIsDoctorModalOpen(true)}
                className="bg-brand-blue hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={
            <Hero 
              onStartAnalysis={handleStartAnalysis} 
              onUploadReport={handleUploadReport} 
            />
          } />
          <Route path="/features" element={
            <div className="py-20">
              <Features />
            </div>
          } />
          <Route path="/understanding-engine" element={<UnderstandingEngine />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 py-8 border-t border-slate-800 text-center text-slate-400 text-sm text-white">
        <p>&copy; 2026 Health Nexus AI. All rights reserved.</p>
      </footer>

      <DoctorModal 
        isOpen={isDoctorModalOpen} 
        onClose={() => setIsDoctorModalOpen(false)} 
      />

      {/* Floating AI Chatbot */}
      <Chatbot isOpen={isChatbotOpen} onOpenChange={setIsChatbotOpen} />
    </div>
  );
}

export default App;
