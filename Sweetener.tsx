import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { Sticker } from '../components/DoodleUI';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Sweetener: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 px-4 pb-24">
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
         <h1 className="font-display font-black text-6xl text-ink">
           AMAMI
         </h1>
         <p className="font-doodle text-3xl text-punchy font-bold">(甘味) : The Sweetener</p>
         <p className="font-doodle text-xl text-gray-600">"The AMAMI Rewards (Thành tích)"</p>
      </div>

      {/* Circular Collage Layout */}
      <div className="relative max-w-4xl mx-auto min-h-[600px] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
        
        {/* Background decorative circle */}
        <div className="hidden md:block absolute inset-0 border-[3px] border-dashed border-matcha rounded-full animate-[spin_20s_linear_infinite] opacity-20 pointer-events-none" />

        {ACHIEVEMENTS.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0, rotate: index % 2 === 0 ? -10 : 10 }}
            animate={{ scale: 1, rotate: index % 2 === 0 ? -3 : 3 }}
            transition={{ type: 'spring', bounce: 0.5, delay: index * 0.2 }}
            className={`
              relative w-full md:w-96 p-8 bg-white border-4 border-ink shadow-hard rounded-xl
              flex flex-col items-center text-center z-10
              ${index === 0 ? 'md:-translate-x-12 md:-translate-y-12 bg-cream' : 'md:translate-x-12 md:translate-y-12 bg-paper'}
            `}
          >
             {/* Tape */}
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/60 border-l-2 border-r-2 border-white/50 rotate-1 shadow-sm backdrop-blur-sm" />
             
             <div className="mb-6 text-punchy bg-white p-3 rounded-full border-2 border-ink shadow-sm">
                <Award size={40} strokeWidth={2.5} />
             </div>
             
             <h2 className="font-display font-black text-3xl mb-3 text-ink">{achievement.rank}</h2>
             <div className="bg-matcha text-white px-3 py-1 mb-4 rounded-md border-2 border-ink shadow-sm transform -rotate-1">
                <h3 className="font-body font-bold text-sm uppercase tracking-widest">{achievement.title}</h3>
             </div>
             <p className="font-doodle text-xl text-gray-700 leading-snug">{achievement.description}</p>
             <span className="absolute bottom-4 right-4 font-mono text-sm text-gray-400 border border-gray-300 px-2 py-1 rounded bg-white">{achievement.period}</span>
          </motion.div>
        ))}
        
        {/* Stickers */}
        <div className="absolute top-0 right-10 hidden md:block z-20">
            <Sticker text="Top Talent" color="bg-yellow-300" rotate="rotate-6" />
        </div>
        <div className="absolute bottom-20 left-10 hidden md:block z-20">
            <Sticker text="Innovative" color="bg-blue-200" rotate="-rotate-6" />
        </div>
      </div>
    </div>
  );
};

export default Sweetener;