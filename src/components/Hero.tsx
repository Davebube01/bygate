"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronRight, ChevronsDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const heroElements = heroRef.current.children;
        gsap.from(heroElements, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          delay: 0.3,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="relative flex-1 flex flex-col items-center justify-center text-center px-4 mt-20 md:mt-16">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 z-[-1] opacity-30 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:80px_80px]"></div>

      {/* Continue Scrolling Indicator */}
      <div className="hidden lg:flex absolute left-12 top-[60%] -translate-y-1/2 flex-col items-center gap-3 text-zinc-400 z-10 ">
        <span className="text-sm font-medium tracking-widest [writing-mode:vertical-rl] rotate-180">
          Continue Scrolling
        </span>
        <ChevronsDown size={20} className="opacity-70 animate-bounce -mb-3" />
        <ChevronsDown size={20} className="opacity-70 animate-bounce -mt-2" />
      </div>

      <div ref={heroRef} className="flex flex-col items-center w-full z-10">
        <h1 className="text-5xl md:text-7xl lg:text-[100px] font-extrabold leading-[1.1] tracking-tight max-w-6xl mx-auto text-white">
          Empowering <span className="relative inline-block">
            startups
            {/* Orange curved underline SVG */}
            <svg className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-auto text-primary" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path d="M5 15C55 5 145 5 195 15" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/>
            </svg>
          </span><br className="hidden md:block" /> With Innovative <br className="hidden md:block" /> <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-zinc-500">Software Solutions</span>
        </h1>
        
        <p className="mt-10 md:mt-8 text-zinc-400 font-medium max-w-3xl mx-auto text-xl md:text-md md:w-[50%] leading-snug">
          we specialize in transforming visionary ideas into powerful software solutions tailored
          for startups. Our mission is to provide you with the tools and support you need to
          turn your concept into a successful product.
        </p>

        <button className="bg-zinc-900 border border-zinc-800 text-white rounded-full pl-8 pr-2 py-2 flex items-center gap-6 hover:scale-105 transition-transform duration-300 shadow-xl shadow-white/5 group">
          <span className="text-lg font-semibold tracking-wide">Grow your company now</span>
          <div className="bg-primary p-2.5 rounded-full group-hover:bg-primary-hover transition-colors">
            <ChevronRight size={24} className="text-white" strokeWidth={3} />
          </div>
        </button>
      </div>
    </main>
  );
}
