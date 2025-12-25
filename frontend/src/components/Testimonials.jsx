import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ name, content, rating = 5 }) => (
  <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 relative group hover:shadow-md transition-shadow">
    <div className="absolute top-6 right-8 text-[#fbd691] opacity-20">
      <Quote size={40} fill="currentColor" />
    </div>
    <div className="flex gap-4 items-start mb-6">
      <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
        <div className="w-full h-full bg-gradient-to-br from-[#fbd691] to-[#f8c56e]"></div>
      </div>
      <div>
        <h4 className="font-bold text-[#3d342d] text-lg">{name}</h4>
        <p className="text-gray-400 text-sm">Happy Pawrent</p>
      </div>
    </div>
    <p className="text-gray-600 leading-relaxed mb-6 italic">
      "{content}"
    </p>
    <div className="flex gap-1">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} size={20} fill="#fbd691" className="text-[#fbd691]" />
      ))}
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#fef9f1]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        {/* Left: Heading & Google Rating */}
        <div className="flex-1 space-y-8">
          <div className="inline-block bg-[#fbd691] text-[#3d342d] px-4 py-1.5 rounded-full text-sm font-bold relative">
            Testimonial
            <div className="absolute -bottom-1 right-4 w-2 h-2 bg-[#fbd691] rotate-45"></div>
          </div>
          
          <h2 className="text-5xl font-bold text-[#3d342d]">
            What People Say
          </h2>
          
          <p className="text-gray-600 text-lg max-w-md">
            Let's hear from our pawrents about Cat Hotel by RR!
          </p>

          <div className="bg-white p-6 rounded-3xl shadow-sm inline-flex items-center gap-6 border border-gray-100">
            <div className="bg-gradient-to-br from-[#fbd691] to-[#f8c56e] p-4 rounded-2xl">
              <span className="text-3xl font-bold text-white">5.0</span>
            </div>
            <div>
              <p className="font-bold text-[#3d342d]">Google</p>
              <p className="text-gray-400 text-sm mb-1">average rating</p>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#fbd691" className="text-[#fbd691]" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Testimonial List (Scrolling simulated) */}
        <div className="flex-1 space-y-6">
          <TestimonialCard 
            name="Ruvanna Campbell"
            content="bigger and better than she was when I left. Thanks so much I will be definitely looking forward to using your service again. Thanks again for keeping Wittle healthy and happy. 💚"
          />
          <TestimonialCard 
            name="Nindy C. M. Nazri"
            content="Tempat nitipin anabul terbaik sejauh ini. Baru pertama kali nitipin anabul tapi udah nemu yg bener2 bintang 5 ⭐ Mas Rian juga dabesstt 💯"
          />
          <TestimonialCard 
            name="Athira Fajrina"
            content="Penitipan kucing langganan. Yg ngurus bnr2 attentive sm kucing2 yg dititip, jd gak khawatir kucing2 sy diperhatiin dgn baik. Dpt video update jg 2x sehari, dan caretaker nya perhatian bgt ke sifat2 tiap kucing walaupun yg dititipin lg banyak. kucing sy nyaman bgt smp gamau pulang 😂 thank you RR very thorough as always. Recommended bgt."
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

