import React from 'react';
import { ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from './Button';
import { FUNNEL_STAGES } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-hero-gradient">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-purple rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[128px] opacity-10"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-brand-silver/30 bg-white/5 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse"></span>
              <span className="text-sm font-medium text-brand-silver tracking-wide uppercase">Finally. Everything You Need. One System.</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tight leading-tight">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-purple-400">Full Funnel</span><br />
              Growth System™
            </h1>

            <p className="text-xl lg:text-2xl text-zinc-300 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              From Invisible to Inevitable. We build complete growth systems for service businesses from <span className="text-white font-medium">Saddle River</span> to <span className="text-white font-medium">Manalapan</span> & <span className="text-white font-medium">NYC</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="primary" onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}>
                See The Full System
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" onClick={() => window.open('https://instagram.com', '_blank')}>
                DM Us 'GROWTH'
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-zinc-500 pt-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-purple" />
                <span>Complete System</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-zinc-800"></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-zinc-300">2+ Year</span>
                <span>Avg. Retention</span>
              </div>
               <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-zinc-800"></div>
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-brand-purple font-bold">5 Spots</span>
                 <span>/ Quarter</span>
              </div>
            </div>
          </div>

          {/* Visual Funnel Representation */}
          <div className="relative">
            <div className="relative z-10 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:p-8 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">System Architecture</h3>
                <span className="text-xs text-brand-purple font-mono bg-brand-purple/10 px-2 py-1 rounded">LIVE PREVIEW</span>
              </div>
              
              <div className="space-y-4">
                {FUNNEL_STAGES.map((stage, index) => (
                  <div key={stage.id} className="relative group">
                    {/* Connecting Line (Vertical) */}
                    {index !== FUNNEL_STAGES.length - 1 && (
                      <div className="absolute left-6 top-12 bottom-[-16px] w-0.5 bg-gradient-to-b from-brand-purple/50 to-transparent z-0"></div>
                    )}
                    
                    <div className="relative z-10 flex items-center gap-4 bg-black/40 border border-white/5 p-4 rounded-xl hover:border-brand-purple/50 transition-all duration-300">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center border border-white/10 shadow-lg group-hover:shadow-brand-purple/20 group-hover:scale-105 transition-transform">
                        <stage.icon className="w-6 h-6 text-brand-purple" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-white text-sm tracking-wide">{stage.title}</h4>
                          <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-brand-purple group-hover:translate-x-1 transition-all" />
                        </div>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{stage.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/5 text-center">
                 <p className="text-xs text-brand-silver">System Status: <span className="text-green-400">Operational</span> • NJ & NYC Region</p>
              </div>
            </div>
            
            {/* Decorative background visual elements */}
            <div className="absolute -top-10 -right-10 w-24 h-24 border border-brand-purple/20 rounded-full animate-spin-slow"></div>
            <div className="absolute -bottom-5 -left-5 w-40 h-40 border border-brand-silver/10 rounded-full animate-ping-slow"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;