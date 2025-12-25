import React from 'react';
import { Footprints } from 'lucide-react';

const FeatureCard = ({ title, className }) => (
  <div className={`relative rounded-3xl overflow-hidden h-48 group cursor-pointer ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/80 transition-all"></div>
    <div className="absolute bottom-4 left-4 right-4">
      <span className="text-white text-sm font-medium border border-white/40 px-3 py-1 rounded-full backdrop-blur-sm">
        {title}
      </span>
    </div>
    {/* Paw prints decoration */}
    <div className="absolute top-2 right-2 opacity-20 text-white">
      <Footprints size={24} className="rotate-45" />
    </div>
  </div>
);

const Features = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        {/* Left: Image Grid */}
        <div className="flex-1 grid grid-cols-2 gap-4 w-full">
          <FeatureCard title="Premium Cabinet" className="bg-gray-200" />
          <FeatureCard title="Outdoor Playground" className="bg-gray-300" />
          <FeatureCard title="CCTV 24h" className="bg-gray-400" />
          <FeatureCard title="AC 24h" className="bg-gray-200" />
          <FeatureCard title="3x a day Meal" className="bg-gray-300" />
          <FeatureCard title="Personal Litter Box" className="bg-gray-400" />
        </div>

        {/* Right: Content */}
        <div className="flex-1 space-y-8">
          <div className="inline-block bg-[#fbd691]/20 text-[#3d342d] px-4 py-1.5 rounded-full text-sm font-bold relative">
            Our Benefit
            {/* Speech bubble arrow tail */}
            <div className="absolute -bottom-1 right-4 w-2 h-2 bg-[#fbd691]/20 rotate-45"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#3d342d]">
            Why Cat Hotel by RR?
          </h2>
          
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              Give your furry friend a 5-star stay with 24/7 CCTV access, luxurious 
              accommodations, and plenty of playtime in our indoor & outdoor 
              playgrounds only in Cat Hotel by RR.
            </p>
            <p>
              We also provide professional cat grooming services to keep your furry 
              friend clean and happy! 🐾✨
            </p>
          </div>

          <div>
            <p className="font-bold text-[#3d342d] mb-4">Check out our services!</p>
            <button className="bg-[#fbd691] hover:bg-[#f8c56e] text-[#3d342d] px-8 py-4 rounded-2xl font-bold transition-all shadow-md flex items-center gap-2 group">
              Our Services
              <div className="bg-[#3d342d] p-1.5 rounded-full text-white">
                <Footprints size={18} fill="white" className="group-hover:rotate-12 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

