"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const leftFaqs = [
  { num: "01", question: "Who's behind Bytgate?", answer: "Bytgate is powered by a team of expert designers and developers." },
  { num: "03", question: "How long does it take to deliver?", answer: "Delivery times vary by project, but we prioritize speed and efficiency." },
  { num: "05", question: "What if you do not impress me?", answer: "We offer multiple revisions to ensure the final product exceeds your expectations." },
];

const rightFaqs = [
  { num: "02", question: "What is your price like?", answer: "We offer transparent pricing models tailored to your specific needs." },
  { num: "04", question: "Can i get a refund?", answer: "Yes, we have a clear refund policy outlined in our terms of service." },
  { num: "06", question: "Can I offer feedbacks?", answer: "Absolutely! We encourage feedback at every stage of the project." },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-item", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const toggleFaq = (num: string) => {
    setOpenIndex(openIndex === num ? null : num);
  };

  return (
    <section ref={sectionRef} className="w-full relative flex flex-col items-center py-14 md:py-20 md:px-20 max-w-7xl mx-auto bg-[#141414]">
      
      {/* Header section */}
      <div className="w-full flex flex-col md:flex-row md:items-start justify-between gap-6 md:gap-8 mb-20 md:mb-24 items-center text-center md:text-left">
        <div>
          <h2 className="text-3xl md:text-[44px] font-semibold text-white tracking-tight leading-tight">
            Frequently Asked<span className="hidden md:inline"><br /></span>
            <span className="md:text-zinc-400 text-white ml-2 md:ml-0">Questions</span>
          </h2>
        </div>
        <div className="flex justify-center md:justify-end md:mt-4">
          <p className="text-zinc-500 text-sm md:text-sm max-w-[320px] text-center md:text-left leading-relaxed">
            Curiosity didn't kill the cat, it got answers. So we have got answers to all your questions
          </p>
        </div>
      </div>

      {/* Two Column FAQ Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16 relative">
        
        {/* Center Vertical Line (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 top-[10%] bottom-[10%] w-[1px] bg-zinc-800 -translate-x-1/2"></div>

        {/* Left Column */}
        <div className="flex flex-col gap-12">
          {leftFaqs.map((faq) => {
            const isOpen = openIndex === faq.num;
            return (
              <div key={faq.num} className="faq-item">
                <button 
                  onClick={() => toggleFaq(faq.num)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-zinc-500 font-medium tracking-widest">{faq.num}</span>
                    <span className="text-lg md:text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-zinc-300 group-hover:text-white transition-all duration-300 ${isOpen ? 'rotate-45 bg-zinc-800' : ''}`}>
                    <Plus size={20} strokeWidth={1.5} />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-zinc-500 text-sm md:text-base pr-12">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-12">
          {rightFaqs.map((faq) => {
            const isOpen = openIndex === faq.num;
            return (
              <div key={faq.num} className="faq-item">
                <button 
                  onClick={() => toggleFaq(faq.num)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-zinc-500 font-medium tracking-widest">{faq.num}</span>
                    <span className="text-lg md:text-xl font-medium text-white group-hover:text-zinc-300 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-zinc-300 group-hover:text-white transition-all duration-300 ${isOpen ? 'rotate-45 bg-zinc-800' : ''}`}>
                    <Plus size={20} strokeWidth={1.5} />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-zinc-500 text-sm md:text-base pr-12">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Bottom Separator Line */}
      <div className="w-full h-[1px] bg-zinc-800/60 mt-32"></div>
    </section>
  );
}
