import React from 'react';
import Button from './Button';

const Founder: React.FC = () => {
  return (
    <section className="py-24 bg-brand-black text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl border border-zinc-800">
               <img 
                 src="https://picsum.photos/800/1000?grayscale" 
                 alt="Shaun Sanders - Founder of Business Scale Flow" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-8">
                 <p className="text-white font-bold text-xl">Shaun Sanders</p>
                 <p className="text-brand-purple text-sm">Founder & Growth Architect</p>
               </div>
            </div>
            {/* Background pattern */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-brand-purple/20 rounded-2xl -z-0 translate-x-4 translate-y-4"></div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Built by Someone Who Understands <span className="text-brand-purple">Complete Systems</span>
            </h2>
            
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>
                I built Business Scale Flow after watching too many great contractors in NJ and NYC waste money on incomplete solutions.
              </p>
              <p>
                One agency makes videos but doesn't run ads. Another runs ads but has no CRM. You're left coordinating everything, filling the gaps, and wondering why growth feels so hard.
              </p>
              <p>
                The <span className="text-white font-semibold">Full Funnel Growth System™</span> exists because I believed service business owners deserved a complete solution—everything from brand strategy to closed deals, all working together.
              </p>
              <p>
                 I service from <span className="text-white">Saddle River to Manalapan</span>, <span className="text-white">Brooklyn to Bergen County</span>. I know your market. I've built complete systems for businesses just like yours.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
              <Button onClick={() => document.getElementById('audit')?.scrollIntoView({behavior: 'smooth'})}>
                Work With Shaun
              </Button>
              <p className="text-sm text-zinc-500">
                Only <span className="text-brand-purple font-bold">5 Full Systems</span> per quarter
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;