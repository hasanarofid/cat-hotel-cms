import React from 'react';
import { Footprints } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-[#fef9f1]">
      {/* Decorative Cats (Simulated with text/icons) */}
      <div className="absolute top-10 left-10 text-[#fbd691] opacity-30 -rotate-12 hidden md:block">
        <div className="text-8xl">🐈</div>
      </div>
      <div className="absolute bottom-10 right-10 text-[#fbd691] opacity-30 rotate-12 hidden md:block">
        <div className="text-8xl">🐈</div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-4xl md:text-6xl font-bold text-[#3d342d] leading-tight">
          Book Purr-fect Room for Your Cat Today!
        </h2>
        
        <button className="bg-[#fbd691] hover:bg-[#f8c56e] text-[#3d342d] px-12 py-5 rounded-3xl font-bold text-xl transition-all shadow-xl hover:scale-105 flex items-center gap-3 mx-auto group">
          Book Now
          <div className="bg-[#3d342d] p-2 rounded-full text-white">
            <Footprints size={24} fill="white" className="group-hover:rotate-12 transition-transform" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default CTA;

