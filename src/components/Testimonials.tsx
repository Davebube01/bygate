"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full relative flex flex-col items-center py-32 px-4 max-w-7xl mx-auto overflow-hidden">
      {/* Background World Map and blurred avatars */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
         <img src="https://i.pravatar.cc/150?img=33" className="absolute top-[25%] left-[30%] w-20 h-20 rounded-full opacity-30 blur-[2px]" alt="bg avatar" />
         <img src="https://i.pravatar.cc/150?img=44" className="absolute top-[40%] right-[25%] w-16 h-16 rounded-full opacity-20 blur-[2px]" alt="bg avatar" />
         <img src="https://i.pravatar.cc/150?img=55" className="absolute bottom-[15%] left-[25%] w-24 h-24 rounded-full opacity-30 blur-[3px]" alt="bg avatar" />
         <img src="https://i.pravatar.cc/150?img=66" className="absolute bottom-[20%] right-[35%] w-20 h-20 rounded-full opacity-40 blur-[2px]" alt="bg avatar" />
      </div>

      <div className="z-10 flex flex-col items-center w-full">
        <h2 className="text-3xl md:text-5xl font-semibold text-center text-white tracking-tight">Our works speak for us</h2>
        <p className="mt-4 text-zinc-400 text-sm md:text-base text-center max-w-2xl mb-24">
          Hear what our valued clients are saying about the experience of our services
        </p>

        {/* Testimonial Card */}
        <div ref={cardRef} className="relative w-full max-w-3xl bg-[#141414]/90 backdrop-blur-sm border border-zinc-800 rounded-3xl p-10 md:p-14 flex flex-col items-center shadow-2xl mt-8 z-10">
          
          {/* Avatar floating top center */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full border-[6px] border-black overflow-hidden bg-zinc-800">
            <img 
              src="https://i.pravatar.cc/150?img=11" 
              alt="Marlene Brando" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 flex flex-col items-center gap-6">
            {/* Quote Icon */}
            <div className="text-primary text-6xl font-serif italic leading-none h-8 flex items-center justify-center">“</div>

            {/* Quote Text */}
            <p className="text-center text-zinc-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mt-4">
              The team delivered beyond our expectations! Their attention to detail and commitment to our project's success made all the difference. Our new software solution has transformed the way we do business
            </p>

            {/* Stars */}
            <div className="flex gap-2 text-primary my-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={24} fill="currentColor" />
              ))}
            </div>

            {/* Author */}
            <div className="flex flex-col items-center gap-1">
              <h4 className="text-white font-semibold text-lg">Marlene Brando</h4>
              <p className="text-zinc-500 text-sm">Video Editor</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-12 z-10">
          <button className="w-12 h-12 rounded-full border border-zinc-800 bg-[#111] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button className="w-12 h-12 rounded-full border border-zinc-800 bg-[#111] flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}
