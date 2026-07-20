"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const WORKS = [
  "/works/creative.jpg",
  "/works/fash.jpg",
  "/works/mac.jpg",
  "/works/positive.png",
  "/works/preggy.jpg"
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        gsap.from(sectionRef.current.children, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const { clientWidth } = scrollContainerRef.current;
        if (activeIndex < WORKS.length - 1) {
          scrollContainerRef.current.scrollBy({ left: clientWidth, behavior: "smooth" });
        } else {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const width = scrollContainerRef.current.clientWidth;
      const newIndex = Math.round(scrollLeft / width);
      setActiveIndex(newIndex);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth;
      if (direction === "left") {
        scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section ref={sectionRef} className="w-full flex flex-col items-center md:py-24 px-4 max-w-7xl mx-auto">

      {/* Pill Badge */}
      <div className="rounded-full px-6 py-2 text-sm font-medium bg-white text-black shadow-sm">
        Portfolio
      </div>

      {/* Heading */}
      <h2 className="mt-8 text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500 tracking-tight">
        Our Works
      </h2>

      {/* Subtitle Text */}
      <p className="mt-8 text-zinc-300 text-sm md:text-base font-medium text-center">
        We know you love what you see so why not get the best?
      </p>

      {/* Button */}
      <button className="mt-8 bg-[#0a0a0a] border border-zinc-800 text-white rounded-full pl-6 pr-2 py-1.5 flex items-center gap-4 hover:scale-105 transition-transform duration-300 shadow-xl group">
        <span className="text-sm font-semibold tracking-wide ml-2">See more of our works</span>
        <div className="bg-[#ff5500] p-2 rounded-full group-hover:scale-110 transition-transform">
          <ChevronRight size={18} className="text-black" strokeWidth={3} />
        </div>
      </button>

      {/* Carousel */}
      <div className="mt-16 w-full max-w-[1000px] relative">
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full"
        >
          {WORKS.map((src, idx) => (
            <div key={idx} className="min-w-full snap-center flex-shrink-0 flex justify-center px-4">
              {/* Thick white frame mimicking a browser/device */}
              <div className="w-full shadow-2xl">
                <div className="relative w-full aspect-[16/10] md:aspect-[14/8.5] overflow-hidden border-4 border-gray-600 rounded-t-[2rem] p-2 ">
                  <Image src={src} alt={`Work ${idx + 1}`} fill className="object-cover" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-between mt-10 px-6">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {WORKS.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-6 bg-white' : 'w-2 bg-zinc-700'}`}
              />
            ))}
          </div>
          
          {/* Arrows */}
          <div className="flex items-center gap-4">
            <button onClick={() => scroll('left')} className="w-14 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition-colors text-white group">
              <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scroll('right')} className="w-14 h-9 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-zinc-800 transition-colors text-white group">
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
