import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, UserPlus, X, Award } from 'lucide-react';

const doctors = [
  {
    id: 1,
    name: "Dr. Ramesh Kumar",
    specialization: "Cardiologist",
    rating: 4.9,
    reviews: 124,
    experience: "15+ Years",
    location: "Peelamedu, Coimbatore",
    image: "/doctor1.png"
  },
  {
    id: 2,
    name: "Dr. Anitha Sharma",
    specialization: "Neurologist",
    rating: 4.8,
    reviews: 98,
    experience: "12+ Years",
    location: "RS Puram, Coimbatore",
    image: "/doctor2.png"
  },
  {
    id: 3,
    name: "Dr. Karthik Rajan",
    specialization: "General Physician",
    rating: 4.7,
    reviews: 210,
    experience: "10+ Years",
    location: "Gandhipuram, Coimbatore",
    image: "/doctor3.png"
  },
  {
    id: 4,
    name: "Dr. Meenakshi Iyer",
    specialization: "Oncologist",
    rating: 4.9,
    reviews: 86,
    experience: "18+ Years",
    location: "Race Course, Coimbatore",
    image: "/doctor4.png"
  }
];

export default function DoctorModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden glass-effect"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 p-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Top Specialists in Coimbatore
              </h2>
              <p className="text-brand-blue/80 text-sm font-medium flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Based on your location and AI analysis
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Doctor List */}
          <div className="p-6 grid gap-4 grid-cols-1 md:grid-cols-2">
            {doctors.map((doctor) => (
              <div 
                key={doctor.id} 
                className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-2xl p-6 flex flex-col gap-3 transition-all group"
              >
                <div className="flex flex-col flex-1 relative">
                  <h3 className="text-xl font-bold text-slate-100 mb-1">
                    {doctor.name}
                  </h3>
                  
                  <div className="text-brand-purple font-medium mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5" /> {doctor.specialization} &bull; {doctor.experience}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-6 pb-5 border-b border-slate-700/50">
                    <span className="flex items-center gap-1.5 text-yellow-400 font-medium bg-yellow-400/10 px-2 py-1 rounded">
                      <Star className="w-4 h-4 fill-current" /> {doctor.rating} 
                      <span className="text-slate-400 text-xs ml-1">({doctor.reviews} Reviews)</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-slate-500" /> {doctor.location}
                    </span>
                  </div>
                  
                  <button className="w-full bg-brand-blue/10 hover:bg-brand-blue text-brand-blue hover:text-white border border-brand-blue/20 transition-all font-medium py-3 rounded-xl text-sm flex items-center justify-center gap-2">
                    <UserPlus className="w-4 h-4" /> Request Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
