"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (stepsRef.current) {
        gsap.from(stepsRef.current.children, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.3,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full relative overflow-hidden bg-[#141414] md:py-32 py-16 flex flex-col items-center">
      {/* 3D Perspective Grid Background */}
      <div className="absolute bottom-0 left-0 w-full h-[50%] z-0" style={{ perspective: '1000px' }}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:60px_60px]" style={{ transform: 'rotateX(75deg) scale(2.5)', transformOrigin: 'top center' }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#141414]"></div>
      </div>

      <div className="z-10 flex flex-col items-center w-full max-w-5xl px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white text-center">How it works</h2>
        <p className="mt-4 text-zinc-900 text-sm md:text-base text-center">
          This tells you how easy and seamless our process is
        </p>

        <div ref={stepsRef} className="mt-24 w-full flex flex-col md:flex-row justify-between items-center md:items-start relative px-8 md:px-0">
          
          {/* Connecting Dotted Line (Desktop) */}
          <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-zinc-700 z-0"></div>

          {/* Step 1 */}
          <div className="flex flex-col items-center flex-1 relative z-10 mb-16 md:mb-0">
            <div className="w-32 h-32 rounded-full bg-[#1c1c1c] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-zinc-800 flex items-center justify-center text-5xl font-bold bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent mb-6">
              1
            </div>
            <h3 className="text-xl font-bold text-white text-center">Reach Out</h3>
            <p className="mt-2 text-zinc-500 text-sm text-center max-w-[240px]">
              Reach out to us and request for the service you want us to render
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center flex-1 relative z-10 mb-16 md:mb-0">
            <div className="w-32 h-32 rounded-full bg-[#1c1c1c] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-zinc-800 flex items-center justify-center text-5xl font-bold bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent mb-6">
              2
            </div>
            <h3 className="text-xl font-bold text-white text-center">Delivery</h3>
            <p className="mt-2 text-zinc-500 text-sm text-center max-w-[240px]">
              We get your work done and make sure it is delivered within one week
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center flex-1 relative z-10">
            <div className="w-32 h-32 rounded-full bg-[#1c1c1c] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-zinc-800 flex items-center justify-center text-5xl font-bold bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent mb-6">
              3
            </div>
            <h3 className="text-xl font-bold text-white text-center">Excellence</h3>
            <p className="mt-2 text-zinc-500 text-sm text-center max-w-[240px]">
              We deliver excellence making sure that your startup is successful
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
