import React from 'react';
import { Mail, Phone, Linkedin, Coffee } from 'lucide-react';
import { CONTACT } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 pb-24 px-4">
      <div className="max-w-4xl mx-auto bg-ink text-cream p-8 md:p-12 rounded-tl-[3rem] rounded-br-[3rem] border-4 border-matcha shadow-[8px_8px_0px_0px_#88B04B] transform rotate-1">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-widest text-matcha">
              Kanpai <span className="font-doodle text-3xl md:text-4xl normal-case text-white">(乾杯)</span>
            </h2>
            <p className="font-doodle text-2xl text-cream/80">LET'S BREW SOMETHING GREAT.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 bg-cream text-ink px-6 py-3 rounded-full font-bold hover:bg-punchy hover:text-white transition-all border-4 border-transparent hover:border-white hover:scale-105">
              <Mail size={20} />
              <span className="lowercase">{CONTACT.email}</span>
            </a>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-2 bg-cream text-ink px-6 py-3 rounded-full font-bold hover:bg-punchy hover:text-white transition-all border-4 border-transparent hover:border-white hover:scale-105">
              <Phone size={20} />
              <span>{CONTACT.phone}</span>
            </a>
            <a href={`https://${CONTACT.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-cream text-ink px-6 py-3 rounded-full font-bold hover:bg-punchy hover:text-white transition-all border-4 border-transparent hover:border-white hover:scale-105">
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="pt-8 border-t-2 border-dashed border-matcha/30 w-full flex justify-center">
            <div className="bg-punchy text-white px-8 py-3 rounded-xl transform -rotate-2 font-doodle text-2xl border-2 border-white shadow-sm flex items-center gap-3">
               <Coffee size={28} />
              "CÓ LÀM THÌ MỚI CÓ MATCHA"
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;