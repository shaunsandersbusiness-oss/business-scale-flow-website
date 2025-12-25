import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 tracking-tight">Business Scale Flow<span className="text-brand-purple">.</span></h3>
            <p className="text-zinc-400 max-w-sm mb-6">
              The Full Funnel Growth System™ transforms service business owners into market leaders with predictable, scalable revenue.
            </p>
            <p className="text-xs text-zinc-600 uppercase tracking-widest">
              From Invisible to Inevitable
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-zinc-200">The System</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Attract</li>
              <li>Convert</li>
              <li>Close</li>
              <li>Scale</li>
            </ul>
          </div>

          <div>
             <h4 className="font-semibold mb-4 text-zinc-200">Contact</h4>
             <ul className="space-y-2 text-sm text-zinc-400">
               <li>shaun@businessscaleflow.com</li>
               <li>@businessscaleflow</li>
             </ul>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600">
          <p>&copy; {new Date().getFullYear()} Business Scale Flow. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <span>Servicing NJ (Saddle River to Manalapan) & NYC (Brooklyn & Staten Island)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;