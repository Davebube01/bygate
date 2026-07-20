"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

const logos = [
  { src: "/scroll/aws.png", alt: "AWS" },
  { src: "/scroll/netflix.png", alt: "Netflix" },
  { src: "/scroll/sony.png", alt: "Sony" },
  { src: "/scroll/microsoft.png", alt: "Microsoft" },
  { src: "/scroll/meta.png", alt: "Meta" },
];

export default function Logos() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        gsap.from(sectionRef.current, {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power3.out",
          delay: 0.5,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="mt-28 mb-10 bg-[#1c1c1c] py-12 md:py-3 w-full overflow-hidden flex flex-col items-center">
      <div className="relative w-full max-w-[1100px] flex overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] bg-[#151515] py-4">
          {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
            <div key={`${logo.alt}-${index}`} className="relative w-28 h-10 md:w-48 md:h-10 opacity-50 hover:opacity-100 transition-opacity cursor-pointer grayscale hover:grayscale-0 mx-6 md:mx-10 flex-shrink-0">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
