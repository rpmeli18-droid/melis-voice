import React, { useState } from 'react';
import { VoiceAssistant } from './components/VoiceAssistant';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Linkedin, Mail, Phone } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-8 border-b border-white/10 backdrop-blur-md">
        <div className="flex items-center space-x-4">
          <span className="serif text-2xl tracking-widest uppercase font-light">Melis</span>
          <div className="h-[1px] w-12 bg-white/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-medium">Assistant Personnel</span>
        </div>
        
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 hover:bg-white/5 rounded-full transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center space-y-12"
          >
            <div className="text-center space-y-6">
              <h2 className="serif text-5xl font-light tracking-wide italic">Mélissandre</h2>
              <p className="text-white/40 uppercase tracking-[0.4em] text-xs">Fashion Business & Strategy</p>
            </div>
            
            <div className="flex flex-col items-center space-y-6 text-xl font-light tracking-widest uppercase">
              <a href="#" className="hover:text-white/60 transition-colors">Education</a>
              <a href="#" className="hover:text-white/60 transition-colors">Experience</a>
              <a href="#" className="hover:text-white/60 transition-colors">Skills</a>
              <a href="#" className="hover:text-white/60 transition-colors">Contact</a>
            </div>

            <div className="flex space-x-8 pt-12">
              <a href="https://www.linkedin.com/in/melissandre-raphose-place" target="_blank" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:melirp@icloud.com" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <a href="tel:0768046893" className="p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative pt-32 min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] -z-10" />
        
        {/* Vertical Rail Text */}
        <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <span className="vertical-text text-white/20 font-semibold">ESMOD PARIS • FASHION BUSINESS</span>
        </div>
        <div className="fixed right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <span className="vertical-text text-white/20 font-semibold text-right">STRATEGY & COMMUNICATION</span>
        </div>

        {/* Hero Section */}
        <div className="container mx-auto px-8 flex flex-col items-center text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-4"
          >
            <h1 className="serif text-7xl md:text-9xl font-light tracking-tight leading-none">
              Mélissandre <br />
              <span className="italic opacity-60">Rapose-Place</span>
            </h1>
            <p className="text-white/40 uppercase tracking-[0.5em] text-xs md:text-sm font-medium">
              Votre Assistante Personnelle Intelligente
            </p>
          </motion.div>

          {/* Voice Assistant Component */}
          <VoiceAssistant />

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl pt-24 border-t border-white/10"
          >
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Formation</span>
              <p className="serif text-lg font-light italic">ESMOD Paris</p>
              <p className="text-xs text-white/50">Bachelor Fashion Business (2ème année)</p>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Expertise</span>
              <p className="serif text-lg font-light italic">Stratégie & Com</p>
              <p className="text-xs text-white/50">Marketing, CRM, Meta Business Suite</p>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Localisation</span>
              <p className="serif text-lg font-light italic">Paris, France</p>
              <p className="text-xs text-white/50">Les Lilas</p>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Decorative Bottom Line */}
      <div className="fixed bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}
