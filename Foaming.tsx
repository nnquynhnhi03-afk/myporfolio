import React from 'react';
import { ACTIVITIES } from '../constants';
import { motion } from 'framer-motion';
import { Camera, Users, Mic, Sparkles, Video } from 'lucide-react';

const Foaming: React.FC = () => {
  const icons = [Users, Camera, Mic, Video];

  return (
    <div className="min-h-screen pt-12 px-4 pb-24">
      <div className="max-w-4xl mx-auto mb-16 text-center md:text-left">
         <h1 className="font-display font-black text-6xl text-ink mb-2">KATSUDOU</h1>
         <p className="font-doodle text-3xl text-blue-500 font-bold mb-2">(活動) : The Foaming Energy</p>
         <p className="font-doodle text-xl text-gray-600">"Beyond the grind, these activities shaped my leadership and creative vision."</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-10">
        {ACTIVITIES.map((activity, index) => {
          const Icon = icons[index % icons.length];
          const isEven = index % 2 === 0;
          return (
            <motion.div 
              key={index}
              initial={{ x: isEven ? -30 : 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`group flex flex-col md:flex-row items-center gap-6 ${!isEven ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Bubble Icon */}
              <div className="relative shrink-0">
                 <div className="w-20 h-20 bg-white border-4 border-ink rounded-full flex items-center justify-center shadow-hard group-hover:scale-110 transition-transform z-10 relative overflow-hidden">
                    <Icon size={32} className="text-ink relative z-10" />
                    {/* Inner bubble effect */}
                    <div className="absolute top-2 right-3 w-4 h-4 bg-white rounded-full opacity-50" />
                 </div>
                 {/* Foam bubbles decoration */}
                 <div className="absolute -top-3 -right-2 w-6 h-6 bg-cream border-2 border-ink rounded-full animate-bounce delay-75" />
                 <div className="absolute bottom-0 -left-3 w-4 h-4 bg-matcha border-2 border-ink rounded-full animate-bounce" />
              </div>

              {/* Text Content */}
              <div className={`bg-white p-6 rounded-2xl border-2 border-ink shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] w-full relative
                  ${isEven ? 'rounded-tl-none' : 'rounded-tr-none'}
              `}>
                <h3 className="font-display font-bold text-2xl uppercase mb-1">{activity.role}</h3>
                <p className="font-bold text-matcha-dark uppercase text-sm tracking-wider mb-3 border-b-2 border-dashed border-gray-200 pb-2 inline-block">{activity.organization}</p>
                <p className="font-doodle text-xl leading-relaxed">{activity.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Footer foam graphic */}
      <div className="mt-20 flex justify-center opacity-80 gap-4">
        <div className="w-4 h-4 bg-white border-2 border-ink rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
        <div className="w-6 h-6 bg-matcha border-2 border-ink rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
        <div className="w-8 h-8 bg-cream border-2 border-ink rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        <div className="w-6 h-6 bg-punchy/50 border-2 border-ink rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
      </div>
    </div>
  );
};

export default Foaming;