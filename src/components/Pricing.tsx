"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full relative flex flex-col items-center py-20 px-4 max-w-7xl mx-auto ">
      {/* 3D Perspective Grid Background to match screenshot */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ perspective: '1000px' }}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]" style={{ transform: 'rotateX(60deg) scale(2.5)', transformOrigin: 'top center', opacity: 0.5 }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#141414] to-[#141414] opacity-80"></div>
      </div>

      <div className="z-10 flex flex-col items-center w-full">
        {/* Pill Badge */}
        <div className="bg-white rounded-full px-6 py-2 text-sm font-medium text-black shadow-sm">
          Pricing
        </div>

        <h2 className="text-4xl md:text-5xl font-semibold mt-8 text-center text-white tracking-tight">Our Plans</h2>
        <p className="mt-4 text-zinc-200 text-sm md:text-base text-center max-w-2xl">
          We believe in providing flexible and transparent pricing that caters to the unique needs of startups.
        </p>

        {/* Pricing Cards */}
        <div ref={cardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl relative">
          
          {/* Byt Plus Card */}
          <div className="bg-white text-black rounded-xl p-10 flex flex-col items-center shadow-2xl relative z-10">
            <div className="bg-[#111] text-white px-5 py-2 rounded-full text-sm font-medium mb-10">
              Byt Plus
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-10">$1000</div>
            
            <div className="flex flex-col gap-4 w-full items-center text-[15px] text-[#222] fomt-semibold">
              <span>Free Copywriting</span>
              <span>4 Hero iteration</span>
              <span>Kick-off strategy call</span>
              <span>2x rounds of revisions</span>
              <span>Updates every 48 hours</span>
              <span>Framer/Webflow Dev:$2k</span>
            </div>

            <button className="mt-12 w-full bg-[#0a0a0a] text-white rounded-full py-3.5 flex items-center justify-between px-6 hover:bg-zinc-800 transition-colors group">
              <span className="text-sm font-medium">Continue with this plan</span>
              <div className="bg-white text-black rounded-full p-1 group-hover:scale-110 transition-transform">
                <ChevronRight size={18} strokeWidth={3} />
              </div>
            </button>
          </div>

          {/* Byt Pro Card */}
          <div className="bg-primary text-black rounded-xl p-10 flex flex-col items-center shadow-2xl relative z-10">
            <div className="bg-[#111] text-white px-5 py-2 rounded-full text-sm font-medium mb-10">
              Byt Pro
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-10">$2000</div>
            
            <div className="flex flex-col gap-4 w-full items-center text-[15px] font-semibold text-[#111]">
              <span>Full Service</span>
              <span>Upto 60 hours/month</span>
              <span>Updates every 48 hours</span>
              <span>Unlimited brands/users</span>
              <span>Expert project management</span>
              <span>Bi-Weekly progress meetings</span>
            </div>

            <button className="mt-12 w-full bg-[#0a0a0a] text-white rounded-full py-3.5 flex items-center justify-between px-6 hover:bg-zinc-800 transition-colors group">
              <span className="text-sm font-medium">Continue with this plan</span>
              <div className="bg-primary text-black rounded-full p-1 group-hover:scale-110 transition-transform">
                <ChevronRight size={18} strokeWidth={3} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
