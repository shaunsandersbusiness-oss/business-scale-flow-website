import React from 'react';
import { TESTIMONIALS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Results: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-50 border-t border-zinc-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-black mb-4">What Full Funnel Growth Looks Like</h2>
            <p className="text-zinc-600">Real results from service businesses across NJ and NYC.</p>
          </div>
          <a href="#audit" className="hidden md:flex items-center text-brand-purple font-semibold hover:underline mt-4 md:mt-0">
            See More Transformations <ArrowUpRight className="ml-1 w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg border border-zinc-100 hover:shadow-xl transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-xl text-brand-black">{t.role}</h3>
                  <p className="text-sm text-zinc-500">{t.location}</p>
                </div>
                <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified Client</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {t.metrics?.map((m, idx) => (
                  <div key={idx} className="bg-brand-purple/5 p-4 rounded-lg border border-brand-purple/10">
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{m.label}</p>
                    <p className="text-2xl font-bold text-brand-purple">{m.value}</p>
                    <p className="text-xs text-zinc-400 mt-1">{m.description}</p>
                  </div>
                ))}
              </div>

              <blockquote className="text-zinc-700 italic border-l-4 border-brand-purple pl-4 mb-4">
                "{t.quote}"
              </blockquote>
              <p className="font-semibold text-brand-black text-sm">– {t.name}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <a href="#audit" className="inline-flex items-center text-brand-purple font-semibold hover:underline">
            See More Transformations <ArrowUpRight className="ml-1 w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Results;