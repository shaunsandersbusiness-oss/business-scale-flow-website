import React from 'react';
import { Video, Megaphone, Settings2 } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="py-20 bg-white text-brand-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tired of Piecing Together Your Marketing?</h2>
          <p className="text-xl text-zinc-600">You don't have a growth problem. You have a "disconnected tactics" problem.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Card 1 */}
          <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <Video className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">The Video Agency</h3>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Makes pretty content, but...
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Doesn't run ads
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Zero connection to leads
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <Megaphone className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">The Ads Guy</h3>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Runs campaigns, but...
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> No content strategy
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Generic landing pages
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <Settings2 className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">The Automation Tool</h3>
            <ul className="space-y-3 text-zinc-600">
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Great tech, but...
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> You do all the setup
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-red-500">✗</span> Disconnected from sales
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-brand-purple mb-4">What if everything worked together?</p>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            That's the <span className="font-bold text-brand-black">Full Funnel Growth System™</span>. Not separate tactics. A complete, integrated ecosystem.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;