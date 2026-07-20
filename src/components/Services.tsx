"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PILLS = [
  // Row 1
  { text: "Social media Handling", style: "bg-transparent border border-zinc-700 text-zinc-200" },
  { text: "Community Management", style: "bg-transparent border border-zinc-700 text-zinc-200" },
  { text: "Scrum Management", style: "bg-transparent border border-zinc-700 text-zinc-200" },
  { text: "Talent Outsourcing", style: "bg-transparent border border-zinc-700 text-zinc-200" },
  // Row 2
  { text: "UI/UX Design", style: "bg-transparent border border-zinc-800 text-zinc-400" },
  { text: "Backend Development", style: "bg-transparent border border-zinc-800 text-zinc-400" },
  { text: "Frontend Web Development", style: "bg-transparent border border-zinc-800 text-zinc-400" },
  { text: "Mobile development", style: "bg-transparent border border-zinc-800 text-zinc-400" },
  // Row 3
  { text: "Copy Writing", style: "bg-transparent border border-zinc-900 text-zinc-600" },
  { text: "Product Management", style: "bg-transparent border border-zinc-900 text-zinc-600" },
  { text: "Digital marketing", style: "bg-transparent border border-zinc-900 text-zinc-600" },
  { text: "Artificial Intelligence", style: "bg-transparent border border-zinc-900 text-zinc-600" }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      if (sectionRef.current) {
        gsap.from(sectionRef.current.children[0], { y: 30, opacity: 0, duration: 0.8, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
        gsap.from(sectionRef.current.children[1], { y: 30, opacity: 0, duration: 0.8, delay: 0.2, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
        gsap.from(sectionRef.current.children[2], { y: 30, opacity: 0, duration: 0.8, delay: 0.4, scrollTrigger: { trigger: sectionRef.current, start: "top 80%" } });
      }

      // Pills animation
      if (pillsRef.current) {
        gsap.from(pillsRef.current.children, {
          y: 20,
          opacity: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: pillsRef.current,
            start: "top 85%",
          }
        });
      }

      // Cards animation
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          y: 50,
          opacity: 0,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          }
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full flex flex-col items-center md:py-32 py-16 px-4 max-w-7xl mx-auto ">
      {/* Pill Badge */}
      <div className="rounded-full px-6 py-2 text-sm font-medium bg-white text-black shadow-sm">
        Services
      </div>

      {/* Description */}
      <p className="mt-8 text-zinc-400 font-medium max-w-3xl mx-auto text-lg md:text-xl leading-snug text-center">
        we offer a comprehensive suite of services designed to support startups at every stage of their journey. From ideation to launch and beyond, our expert team is dedicated to helping you build innovative software solutions that meet your unique needs.
      </p>

      {/* Button */}
      <button className="mt-8 bg-zinc-900 border border-zinc-800 text-white rounded-full pl-8 pr-2 py-2 flex items-center gap-6 hover:scale-105 transition-transform duration-300 shadow-xl group">
        <span className="text-sm font-semibold tracking-wide">Try Us and never regret</span>
        <div className="bg-primary p-2.5 rounded-full group-hover:bg-primary-hover transition-colors">
          <ChevronRight size={20} className="text-white" strokeWidth={3} />
        </div>
      </button>

      {/* Tags Cloud */}
      <div ref={pillsRef} className="my-10 flex flex-wrap justify-center gap-3 max-w-4xl">
        {PILLS.map((pill, i) => (
          <div key={i} className={`px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-transform hover:scale-105 ${pill.style}`}>
            {pill.text}
          </div>
        ))}
      </div>

      {/* Cards Grid */}
      <div ref={cardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          {/* UI/UX Design Card */}
          <div className="bg-[#222] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
            <div className="w-full flex items-center justify-center">
              <img src="/services/backing.png" alt="UI/UX Design backing" className="w-full h-auto object-contain" />
            </div>
            
            <div>
              <div className="flex items-center gap-1.5 text-xl">
                <span className="text-primary font-semibold">UI/UX</span>
                <span className="text-white font-semibold">Design</span>
              </div>
              <p className="text-zinc-300 text-sm mt-3 leading-relaxed">
                Our UX/UI design team crafts intuitive and visually appealing interfaces that enhance user engagement
              </p>
            </div>
          </div>

          {/* Talent Outsourcing Card */}
          <div className="bg-[#222] border border-zinc-800 rounded-xl p-8 flex items-center justify-center h-[100px] hover:bg-zinc-800/50 transition-colors cursor-pointer">
            <h3 className="font-bold text-2xl md:text-3xl tracking-wide flex gap-2">
              <span className="text-zinc-300">Talent</span> <span className="text-zinc-600">Outsourcing</span>
            </h3>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex md:flex-col flex-col-reverse gap-6">
          {/* AI Card */}
          <div className="bg-primary rounded-xl p-4 flex items-center justify-center h-[100px] shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform cursor-pointer">
            <h3 className="font-medium text-2xl md:text-3xl tracking-wide bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
              Artificial Intelligence
            </h3>
          </div>

          {/* Software Development Card */}
          <div className="bg-[#222] border border-zinc-800 rounded-xl p-6 flex flex-col gap-6">
            <div className="w-full flex items-center justify-center">
              <img src="/services/backing2.png" alt="Software Development backing" className="w-full h-auto object-contain" />
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xl">
                <span className="text-primary font-semibold">Software</span>
                <span className="text-white font-semibold">Development</span>
              </div>
              <p className="text-zinc-300 text-sm mt-3 leading-relaxed">
                Our custom software development services focus on creating solutions specifically designed for your business objectives.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
