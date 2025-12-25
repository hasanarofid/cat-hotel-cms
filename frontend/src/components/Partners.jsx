import React from 'react';

const Partners = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-[#3d342d] mb-12">As Seen on</h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-70 grayscale hover:grayscale-0 transition-all">
          {/* Mock Logos */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#00A9E0] rounded-full flex items-center justify-center text-white font-bold text-xl">U</div>
            <span className="text-2xl font-black text-[#3d342d]">UP</span>
          </div>
          <div className="text-4xl font-serif font-bold text-[#E5007E]">NOVA</div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-full"></div>
            </div>
            <span className="text-3xl font-bold text-black tracking-tighter">TripZilla</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;

