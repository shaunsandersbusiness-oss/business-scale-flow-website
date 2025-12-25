import React from 'react';
import { COMPARISON_POINTS } from '../constants';
import { Check, X } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">Why Full Funnel Wins Every Time</h2>
          <p className="text-zinc-600 text-lg">The difference between a vendor and a growth partner.</p>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl border border-zinc-200 shadow-xl">
          <div className="grid grid-cols-3 bg-brand-black text-white p-6">
            <div className="col-span-1 font-semibold text-lg flex items-center">Features</div>
            <div className="col-span-1 font-semibold text-lg text-center text-zinc-400">Typical Agency</div>
            <div className="col-span-1 font-bold text-lg text-center text-brand-purple bg-brand-purple/10 -m-6 p-6 flex items-center justify-center">
              Full Funnel Growth System™
            </div>
          </div>

          <div className="divide-y divide-zinc-100">
            {COMPARISON_POINTS.map((point, idx) => (
              <div key={idx} className="grid grid-cols-3 p-6 hover:bg-zinc-50 transition-colors items-center">
                <div className="col-span-1 font-medium text-brand-black">{point.feature}</div>
                <div className="col-span-1 text-center text-zinc-500 text-sm md:text-base px-2">
                  <span className="md:hidden block mb-1 text-red-500"><X className="w-4 h-4 mx-auto"/></span>
                  {point.typical}
                </div>
                <div className="col-span-1 text-center font-semibold text-brand-purple text-sm md:text-base px-2 bg-purple-50/50 -my-6 py-8 h-full flex items-center justify-center border-l border-purple-100">
                  <span className="md:hidden block mb-1"><Check className="w-4 h-4 mx-auto"/></span>
                  {point.fullFunnel}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-brand-black text-white p-8 rounded-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Check className="w-40 h-40 text-brand-purple" />
          </div>
          <blockquote className="relative z-10 text-xl md:text-2xl font-light italic">
            "I spent 2 years bouncing between agencies. 90 days with the Full Funnel Growth System™ generated more qualified leads than the previous 24 months combined."
          </blockquote>
          <footer className="mt-4 text-brand-silver font-semibold">– Mark T., HVAC Contractor, Bergen County</footer>
        </div>
      </div>
    </section>
  );
};

export default Comparison;