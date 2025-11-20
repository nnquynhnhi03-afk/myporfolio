import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { EDUCATION, EXPERIENCES } from '../constants';
import { DoodleBox, Tape, HandDrawnArrow } from '../components/DoodleUI';
import { GraduationCap, Book, Languages, Coffee, ArrowDown, Sparkles } from 'lucide-react';

const Home: React.FC = () => {
  const [isBrewing, setIsBrewing] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const startBrewing = () => {
    setIsBrewing(true);
    setTimeout(() => setShowContent(true), 800);
  };

  return (
    <div className="pb-20">
      <AnimatePresence>
        {!showContent && (
          <motion.div 
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-lg w-full text-center"
            >
              {/* Speech Bubble */}
              <div className="bg-white border-4 border-ink rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] p-12 shadow-hard relative z-10">
                <h1 className="font-doodle text-4xl md:text-5xl leading-tight text-ink">
                  DO YOU LIKE A CUP OF MATCHA?
                </h1>
              </div>
              {/* Bubble tail */}
              <div className="absolute bottom-20 left-1/2 -translate-x-1/2 translate-y-full w-10 h-10 bg-white border-r-4 border-b-4 border-ink rotate-45 z-0"></div>

              <div className="mt-16 flex flex-col md:flex-row justify-center gap-6 relative z-20">
                <button 
                  onClick={startBrewing}
                  className="bg-matcha hover:bg-matcha-dark text-white font-display font-black text-xl px-8 py-4 rounded-full border-4 border-ink shadow-hard hover:translate-y-1 hover:shadow-hard-sm transition-all flex items-center justify-center gap-2"
                >
                  <Coffee /> YES, LET'S BREW!
                </button>
                <button 
                   onClick={startBrewing}
                   className="bg-cream hover:bg-yellow-200 text-ink font-display font-black text-xl px-8 py-4 rounded-full border-4 border-ink shadow-hard hover:translate-y-1 hover:shadow-hard-sm transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles /> WHAT'S INSIDE?
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showContent && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-20 pt-10"
        >
          {/* SECTION 1: GENRYOU (The Source) */}
          <section className="relative px-4 max-w-6xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <div className="inline-block relative">
                <Tape className="-top-6 left-1/2 -translate-x-1/2 w-48 h-12 bg-matcha/60 rotate-2" />
                <h1 className="font-display font-black text-6xl md:text-8xl text-ink tracking-tighter uppercase">
                  GENRYOU
                </h1>
                <span className="font-doodle text-3xl md:text-4xl text-matcha block">(原料) : The Source</span>
              </div>
              
              <div className="mt-8 space-y-2">
                <h2 className="font-display font-black text-4xl md:text-5xl text-ink uppercase transform -rotate-1">
                  Nguyen Ngoc Quynh Nhi
                </h2>
                <p className="font-doodle text-2xl text-punchy font-bold">
                  MARKETING STORYTELLER & CONTENT CREATIVE
                </p>
              </div>
            </div>

            {/* Horizontal Education Blocks */}
            <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8">
              <DoodleBox rotate={-1} className="flex-1 max-w-xs mx-auto w-full" bgColor="bg-white">
                <div className="flex items-center gap-3">
                  <div className="bg-punchy/20 p-2 rounded-full border-2 border-ink text-punchy">
                     <GraduationCap size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-sm uppercase text-gray-500">Foreign Trade Univ.</h3>
                    <p className="font-display font-black text-lg">Int. Business</p>
                  </div>
                </div>
              </DoodleBox>

              <DoodleBox rotate={1} className="flex-1 max-w-xs mx-auto w-full" bgColor="bg-matcha-light">
                <div className="flex items-center gap-3">
                  <div className="bg-matcha/20 p-2 rounded-full border-2 border-ink text-matcha-dark">
                     <Book size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-sm uppercase text-gray-500">GPA Score</h3>
                    <p className="font-display font-black text-lg">{EDUCATION.gpa}</p>
                  </div>
                </div>
              </DoodleBox>

              <DoodleBox rotate={-1} className="flex-1 max-w-xs mx-auto w-full" bgColor="bg-blue-100">
                 <div className="flex items-center gap-3">
                  <div className="bg-blue-200 p-2 rounded-full border-2 border-ink text-blue-600">
                     <Languages size={24} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-sm uppercase text-gray-500">Proficiency</h3>
                    <p className="font-display font-black text-lg">{EDUCATION.language}</p>
                  </div>
                </div>
              </DoodleBox>
            </div>
          </section>

          {/* DIVIDER */}
          <div className="flex flex-col items-center justify-center gap-2 py-4">
             <p className="font-doodle text-xl text-gray-500">Scroll to Grind</p>
            <HandDrawnArrow className="text-matcha animate-bounce" />
          </div>

          {/* SECTION 2: NIGAMI (The Grinding) */}
          <section className="px-4 max-w-4xl mx-auto">
            <div className="text-center mb-16">
               <h2 className="font-display font-black text-5xl md:text-7xl text-ink">
                NIGAMI
                <span className="block font-doodle text-3xl text-gray-500 mt-2">(苦味) : The Grinding Chapters</span>
              </h2>
              <p className="font-doodle text-xl mt-4 max-w-2xl mx-auto bg-white p-4 border-2 border-ink rounded-xl shadow-sm rotate-1">
                "Every perfect powder requires dedication. These are the hours spent at the grinding wheel."
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="relative flex flex-col items-center gap-16 w-full pl-4 md:pl-0">
              {/* Central Line */}
              <div className="absolute left-8 md:left-1/2 top-10 bottom-10 w-1 bg-ink border-l-2 border-dashed border-gray-400 hidden md:block" />

              {EXPERIENCES.map((exp, index) => {
                // Styles based on index/id
                 const styles = {
                    qiaodan: { 
                        shape: 'rounded-[3rem] rounded-br-md', 
                        color: 'bg-punchy text-white',
                        rotate: '-rotate-1'
                    },
                    richy: { 
                        shape: 'rounded-[4rem] rounded-tl-none', 
                        color: 'bg-cream text-ink',
                        rotate: 'rotate-2'
                    },
                    risehub: { 
                        shape: 'rounded-3xl border-[5px]', 
                        color: 'bg-matcha text-ink',
                        rotate: '-rotate-2'
                    },
                    '5s': { 
                        shape: 'rounded-[2rem] rounded-br-[4rem]', 
                        color: 'bg-ink text-white',
                        rotate: 'rotate-1'
                    }
                };
                
                const style = styles[exp.id as keyof typeof styles];
                
                return (
                  <React.Fragment key={exp.id}>
                    <motion.div 
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      className={`relative w-full md:w-[85%] z-10 flex ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
                    >
                      <Link to={`/experience/${exp.id}`} className="w-full md:w-[500px] group">
                        <div className={`
                            relative border-4 border-black shadow-hard p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-hard-lg
                            ${style.shape} ${style.color} ${style.rotate}
                        `}>
                           {/* Content */}
                           <div className="space-y-3">
                              <h3 className="font-display font-black text-2xl md:text-3xl uppercase leading-none">{exp.company}</h3>
                              <p className="font-doodle text-xl md:text-2xl font-bold opacity-90">{exp.role}</p>
                              <div className="inline-block px-3 py-1 border-2 border-current rounded-full font-mono text-sm font-bold bg-white/20">
                                 {exp.period}
                              </div>
                           </div>

                           {/* CTA Button */}
                           <div className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 translate-x-0 bg-white text-ink border-4 border-ink rounded-full p-3 shadow-hard transition-transform group-hover:rotate-12 group-hover:scale-110">
                              <HandDrawnArrow direction="right" className="w-6 h-6" />
                           </div>
                        </div>
                      </Link>
                    </motion.div>

                    {/* Connector Arrow for Mobile/Desktop */}
                    {index < EXPERIENCES.length - 1 && (
                       <div className="md:hidden">
                          <ArrowDown className="text-ink animate-bounce" size={32} />
                       </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </section>
        </motion.div>
      )}
    </div>
  );
};

export default Home;