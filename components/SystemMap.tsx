import React from 'react';
import { FUNNEL_STAGES } from '../constants';

const SystemMap: React.FC = () => {
  return (
    <section id="system" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            The 4 Stages That Build <span className="text-brand-purple">Market Leaders</span>
          </h2>
          <p className="text-xl text-brand-silver max-w-2xl mx-auto">
            Each stage feeds the next. All stages work together. Set up once, scales forever.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-purple to-transparent -translate-y-1/2 z-0 opacity-50"></div>

          <div className="grid lg:grid-cols-4 gap-8">
            {FUNNEL_STAGES.map((stage, idx) => (
              <div key={stage.id} className="relative group">
                {/* Mobile Connector */}
                {idx !== FUNNEL_STAGES.length - 1 && (
                  <div className="lg:hidden absolute left-1/2 bottom-[-32px] w-0.5 h-8 bg-brand-purple -translate-x-1/2"></div>
                )}

                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl h-full hover:border-brand-purple/50 transition-all duration-300 hover:bg-zinc-900/80 group-hover:-translate-y-2 shadow-2xl">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-brand-dark rounded-full border border-zinc-700 flex items-center justify-center mb-6 mx-auto lg:mx-0 relative z-10 group-hover:border-brand-purple group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                    <stage.icon className="w-8 h-8 text-brand-purple" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 text-center lg:text-left">
                    <span className="text-brand-purple mr-2">{idx + 1}.</span>
                    {stage.title}
                  </h3>
                  
                  <p className="text-zinc-400 mb-6 text-sm leading-relaxed text-center lg:text-left">
                    {stage.description}
                  </p>

                  <div className="border-t border-zinc-800 pt-4">
                    <ul className="space-y-2">
                      {stage.outputs.map((output, i) => (
                        <li key={i} className="text-xs font-medium text-brand-silver flex items-center">
                          <span className="w-1.5 h-1.5 bg-brand-purple rounded-full mr-2"></span>
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
           <p className="text-brand-silver text-sm mb-6">This is why our clients stay 2+ years. It's not a campaign. It's a complete growth engine.</p>
           <button className="bg-white text-brand-black px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10" onClick={() => document.getElementById('audit')?.scrollIntoView({behavior: 'smooth'})}>
             See The System Work in Your Market
           </button>
        </div>
      </div>
    </section>
  );
};

export default SystemMap;