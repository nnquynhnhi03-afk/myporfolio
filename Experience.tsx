import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { EXPERIENCES } from '../constants';
import { Tape, HandDrawnArrow } from '../components/DoodleUI';
import { Calendar, PenTool, Users, TrendingUp, Video, Megaphone, Search, FileText, Lightbulb, Image, Film, Smile } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  planning: <Calendar size={24} />,
  strategy: <PenTool size={24} />,
  megaphone: <Megaphone size={24} />,
  calendar: <Calendar size={24} />,
  users: <Users size={24} />,
  bulb: <Lightbulb size={24} />,
  chart: <TrendingUp size={24} />,
  script: <FileText size={24} />,
  pen: <Image size={24} />,
  video: <Film size={24} />,
  search: <Search size={24} />,
  smile: <Smile size={24} />
};

const Experience: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const job = EXPERIENCES.find(e => e.id === id);

  if (!job) return <Navigate to="/" replace />;

  const isQiaodan = id === 'qiaodan';
  const isRichy = id === 'richy';
  const isRisehub = id === 'risehub';
  const is5s = id === '5s';

  return (
    <div className="min-h-screen pb-20 px-4 max-w-5xl mx-auto pt-8 md:pt-12">
      <Link to="/" className="inline-flex items-center gap-2 font-doodle text-xl mb-8 hover:-translate-x-2 transition-transform bg-white px-4 py-2 rounded-full border-2 border-ink shadow-sm">
        <HandDrawnArrow direction="left" className="w-5 h-5" /> Back to Menu
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-paper border-4 border-ink p-6 md:p-12 rounded-[2rem] shadow-hard-lg"
      >
        <Tape className="-top-6 left-10 bg-punchy/80 rotate-3" />
        
        {/* HEADER */}
        <div className="border-b-4 border-dashed border-gray-300 pb-8 mb-10">
          <h1 className="font-display font-black text-4xl md:text-6xl uppercase leading-none mb-4">
            {job.company}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-doodle text-2xl md:text-3xl text-matcha-dark font-bold bg-white px-3 py-1 border-2 border-ink rounded-lg transform -rotate-1">
                {job.role}
            </span>
            <div className="inline-block bg-ink text-white font-mono px-4 py-2 rounded-md transform rotate-1">
                {job.period}
            </div>
          </div>
        </div>

        {/* QIAODAN VIETNAM LAYOUT */}
        {isQiaodan && (
          <div className="space-y-8">
            <h2 className="font-display font-bold text-2xl text-center mb-6 uppercase decoration-wavy underline decoration-matcha">Core Scopes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {job.details.highlights.map((item, i) => (
                <div key={i} className="group border-4 border-ink rounded-2xl p-6 bg-white hover:bg-cream transition-all hover:-translate-y-1 shadow-hard-sm">
                    <div className="w-12 h-12 bg-punchy text-white border-2 border-ink rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        {iconMap[item.icon]}
                    </div>
                    <h3 className="font-display font-bold text-xl mb-2 leading-tight">{item.title}</h3>
                    <p className="font-doodle text-lg text-gray-700 leading-snug">{item.desc}</p>
                </div>
                ))}
            </div>
            <div className="mt-8 bg-ink text-white p-6 rounded-xl border-4 border-matcha transform rotate-1 text-center">
                <h3 className="font-display font-bold text-xl uppercase tracking-widest text-matcha">Key Achievement</h3>
                <p className="font-doodle text-2xl mt-2">{job.details.achievement}: {job.details.achievementDesc}</p>
            </div>
          </div>
        )}

        {/* RICHY GROUP LAYOUT */}
        {isRichy && (
          <div className="flex flex-col md:flex-row gap-12">
             <div className="flex-1">
                 <h2 className="font-doodle text-2xl font-bold mb-6 flex items-center gap-2">
                    <span className="w-8 h-1 bg-ink rounded-full"></span> Timeline Scope
                 </h2>
                 <div className="relative border-l-4 border-ink ml-4 space-y-10 py-2">
                    {job.details.highlights.map((item, i) => (
                      <div key={i} className="relative pl-10 group">
                        <div className="absolute -left-[1.1rem] top-1 bg-white border-4 border-ink rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-punchy transition-colors">
                            <div className="w-2 h-2 bg-ink rounded-full" />
                        </div>
                        <div className="bg-white p-4 rounded-lg border-2 border-ink shadow-sm transform group-hover:translate-x-2 transition-transform">
                            <h3 className="font-display font-bold text-lg text-punchy uppercase">{item.title}</h3>
                            <p className="font-doodle text-xl">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>
             
             {/* Focal Point: 100k Views */}
             <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative w-72 h-72">
                  <div className="absolute inset-0 border-4 border-dashed border-matcha rounded-full animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-4 bg-punchy text-white rounded-full border-4 border-ink flex flex-col items-center justify-center shadow-hard text-center p-6 transform rotate-3">
                    <span className="font-display font-black text-6xl">100K+</span>
                    <span className="font-doodle text-2xl uppercase mt-2 border-t-2 border-white pt-2 w-full">TikTok Views</span>
                  </div>
                  <div className="absolute -top-4 -right-4 bg-white text-ink px-4 py-2 rounded-full border-2 border-ink font-bold shadow-hard-sm rotate-12">
                    Viral!
                  </div>
                </div>
             </div>
          </div>
        )}

        {/* RISEHUB AGENCY LAYOUT */}
        {isRisehub && (
           <div className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {job.details.highlights.map((item, i) => (
                     <div key={i} className={`p-6 border-4 border-ink shadow-hard-sm flex flex-col gap-3
                        ${i === 0 ? 'bg-matcha-light rounded-tl-[2rem]' : ''}
                        ${i === 1 ? 'bg-white rounded-tr-[2rem]' : ''}
                        ${i === 2 ? 'bg-white rounded-bl-[2rem]' : ''}
                        ${i === 3 ? 'bg-cream rounded-br-[2rem]' : ''}
                     `}>
                        <div className="w-10 h-10 bg-white border-2 border-ink rounded-lg flex items-center justify-center">
                           {iconMap[item.icon]}
                        </div>
                        <div>
                           <h4 className="font-bold uppercase text-sm tracking-wider text-gray-500">{item.title}</h4>
                           <p className="font-doodle text-xl font-bold leading-tight">{item.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
               <div className="bg-ink text-cream p-6 rounded-2xl border-4 border-matcha transform -rotate-1 text-center shadow-hard">
                 <h3 className="font-display font-bold text-3xl">{job.details.achievement} Growth</h3>
                 <p className="font-doodle opacity-80">{job.details.achievementDesc}</p>
               </div>
           </div>
        )}

        {/* 5S CONSULTING LAYOUT */}
        {is5s && (
           <div className="space-y-10">
              <div className="bg-yellow-50 p-8 rounded-xl border-2 border-ink shadow-[6px_6px_0px_0px_#1A1A1A] rotate-1 relative">
                 <Tape className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-200/80" />
                 <h3 className="font-doodle text-3xl font-bold mb-6 text-center underline decoration-punchy">My Checklist</h3>
                 <ul className="space-y-4">
                    {job.details.highlights.map((item, i) => (
                       <li key={i} className="flex items-start gap-4">
                          <div className="w-8 h-8 border-2 border-ink bg-white flex items-center justify-center shrink-0 mt-1">
                             <div className="w-6 h-6 bg-matcha" style={{ clipPath: 'polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%)' }} />
                          </div>
                          <div className="font-body text-lg">
                             <span className="font-bold block text-xl">{item.title}</span> 
                             <span className="text-gray-700 font-doodle text-xl">{item.desc}</span>
                          </div>
                       </li>
                    ))}
                 </ul>
              </div>
              
              <div className="flex justify-end pr-4">
                 <div className="relative max-w-md w-full">
                    {/* Speech Bubble */}
                    <div className="bg-white border-4 border-ink p-8 rounded-[2rem] relative shadow-hard z-10">
                       <p className="font-display font-black text-3xl text-punchy uppercase leading-tight">
                          {job.details.achievement}
                       </p>
                       <p className="font-doodle text-xl mt-2 text-ink">
                          {job.details.achievementDesc}
                       </p>
                       <div className="absolute -bottom-6 right-12 w-10 h-10 bg-white border-r-4 border-b-4 border-ink transform rotate-45"></div>
                    </div>
                 </div>
              </div>
           </div>
        )}

      </motion.div>
    </div>
  );
};

export default Experience;