import React from 'react';
import { Calendar, Instagram, ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section id="audit" className="py-24 bg-gradient-to-br from-brand-black via-zinc-900 to-brand-purpleDark relative overflow-hidden">
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Stop Piecing It Together?</h2>
          <p className="text-xl text-brand-silver">
            Only 5 complete systems per quarter. See if full funnel growth is right for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Option 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-2 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-500"></div>
            <Instagram className="w-10 h-10 text-brand-black mb-6 group-hover:text-brand-purple transition-colors" />
            <h3 className="text-2xl font-bold text-brand-black mb-2">DM 'GROWTH'</h3>
            <p className="text-zinc-600 mb-6 text-sm">Fastest response. Discuss your current funnel gaps via Instagram.</p>
            <button className="w-full py-3 bg-zinc-100 hover:bg-zinc-200 text-brand-black font-semibold rounded-lg flex items-center justify-center transition-colors">
              Go to Instagram <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>

          {/* Option 2 - Featured */}
          <div className="bg-brand-purple p-8 rounded-2xl shadow-2xl shadow-brand-purple/40 transform scale-105 relative z-10 text-white">
            <div className="absolute top-4 right-4 bg-white/20 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Most Popular</div>
            <Calendar className="w-10 h-10 mb-6" />
            <h3 className="text-2xl font-bold mb-2">Full Funnel Audit</h3>
            <p className="text-purple-100 mb-6 text-sm">45-min deep dive. We map your current funnel and identify gaps.</p>
            <button className="w-full py-3 bg-white text-brand-purple font-bold rounded-lg flex items-center justify-center hover:bg-purple-50 transition-colors shadow-lg">
              Book Audit Now
            </button>
          </div>

          {/* Option 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-2 relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-1 bg-zinc-300"></div>
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center mb-6">
               <span className="font-bold text-xl">F</span>
            </div>
            <h3 className="text-2xl font-bold text-brand-black mb-2">Free Training</h3>
            <p className="text-zinc-600 mb-6 text-sm">No commitment. Weekly breakdowns on systematic growth.</p>
            <button className="w-full py-3 bg-zinc-100 hover:bg-zinc-200 text-brand-black font-semibold rounded-lg flex items-center justify-center transition-colors">
              Follow Us <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>

        <div className="mt-16 text-center text-zinc-500 text-sm flex flex-col items-center gap-2">
           <p>90-day implementation. Only 5 systems per quarter.</p>
           <p className="text-zinc-600">Servicing NJ (Saddle River to Manalapan) & NYC (Brooklyn & Staten Island)</p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;