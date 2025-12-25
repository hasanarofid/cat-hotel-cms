import React from 'react';
import { Home } from 'lucide-react';
import catBg from '../assets/cat.jpg';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${catBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight drop-shadow-lg">
          A <span className="bg-[#fbd691] text-[#3d342d] px-4 rounded-2xl inline-block rotate-[-2deg] my-2">Purr-fect</span> Stay
          <br />
          for <span className="inline-flex items-center justify-center bg-[#fbd691]/90 rounded-xl p-2 mx-2 align-middle">
            <Home className="text-[#3d342d]" size={40} fill="#3d342d" />
          </span> Your
          <br />
          Lovely Cat
        </h1>
      </div>
    </section>
  );
};

export default Hero;

