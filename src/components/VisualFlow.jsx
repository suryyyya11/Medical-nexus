import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, FileText, BrainCircuit, UserCheck, CalendarCheck, Video } from 'lucide-react';

const steps = [
  { id: 1, label: 'Describe Symptoms', icon: MessageSquare },
  { id: 2, label: 'Upload Reports', icon: FileText },
  { id: 3, label: 'AI Understands Health', icon: BrainCircuit },
  { id: 4, label: 'Get Specialist Recommendation', icon: UserCheck },
  { id: 5, label: 'Book Consultation', icon: CalendarCheck },
  { id: 6, label: 'Start Televisit', icon: Video }
];

export default function VisualFlow() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="workflow" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
            How The AI Workflow Connects You
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A seamless journey from understanding your symptoms to connecting you with the right specialist via teleconsultation.
          </p>
        </div>

        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Connecting Line for desktop */}
          <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-1 bg-slate-800 rounded-full" />
          <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-brand-blue to-brand-purple rounded-full origin-left scale-x-0" 
               style={{ animation: 'flowLine 2s forwards 0.5s' }} />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id} 
                className="flex flex-col items-center relative"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="w-24 h-24 rounded-2xl glass-effect flex items-center justify-center mb-4 text-brand-blue shadow-lg group hover:border-brand-blue/50 transition-colors">
                  <step.icon className="w-10 h-10 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-center">
                  <div className="text-brand-purple font-mono text-sm mb-1">Step {step.id}</div>
                  <h3 className="text-slate-200 font-medium text-sm lg:text-base leading-tight">
                    {step.label}
                  </h3>
                </div>
                
                {/* Mobile connecting line */}
                {index < steps.length - 1 && (
                  <div className="md:hidden w-1 h-8 bg-slate-800 my-2 rounded-full" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes flowLine {
          to { transform: scaleX(1); }
        }
      `}} />
    </section>
  );
}
