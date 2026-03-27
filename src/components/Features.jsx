import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Mic, FileSearch, Stethoscope, Clock, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Brain,
    title: 'AI Health Understanding Engine',
    description: 'Combines user symptoms, previous medical history, and uploaded medical reports to intelligently predict possible health conditions and recommend the correct specialist.',
    link: '/understanding-engine',
    cta: 'Launch Diagnostic Tool'
  },
  {
    icon: Mic,
    title: 'Multilingual Voice & Text',
    description: 'Users can describe symptoms using voice or text in regional languages (Tamil, English, Hindi etc.), making the platform accessible for rural and elderly users.'
  },
  {
    icon: FileSearch,
    title: 'AI Medical Report Analysis',
    description: 'Extracts important medical values from uploaded reports such as blood tests, MRI, ECG, prescriptions, and identifies abnormal patterns to assist diagnosis.'
  },
  {
    icon: Stethoscope,
    title: 'Smart Specialist Recommendation',
    description: 'Recommends the most appropriate specialist (cardiologist, neurologist, oncologist etc.) based on combined analysis of symptoms and health history.'
  },
  {
    icon: Clock,
    title: 'Smart Wait-Time Optimization',
    description: 'Suggests doctors with the shortest waiting time, optimal availability, affordable cost, and good ratings to reduce delays.'
  },
  {
    icon: MessageCircle,
    title: 'Multilingual AI Chatbot',
    description: 'Users can ask medical questions in simple language and receive easy-to-understand guidance, follow-up questions, and consultation suggestions.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-purple font-semibold tracking-wide uppercase text-sm mb-3">
            Advanced Intelligence
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Smarter healthcare, powered by AI
          </h3>
          <p className="text-slate-400 text-lg">
            Our intelligent platform connects all the dots—your symptoms, history, and reports—to deliver fast, accurate, and accessible care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-effect rounded-2xl p-8 hover:bg-slate-800/80 transition-all group overflow-hidden relative border border-slate-800"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform translate-x-1/4 -translate-y-1/4">
                <feature.icon className="w-48 h-48" />
              </div>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-400 leading-relaxed text-sm mb-6">
                {feature.description}
              </p>
              
              {feature.link && (
                <Link 
                  to={feature.link}
                  className="inline-flex items-center gap-2 text-brand-blue font-bold text-sm hover:gap-3 transition-all"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  {feature.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
