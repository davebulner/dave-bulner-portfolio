"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Footer() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Animate the massive headline words
    gsap.from('.footer-word', {
      y: 100,
      opacity: 0,
      duration: 1.5,
      stagger: 0.15,
      ease: "power4.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate social links and copyright
    gsap.from(['.footer-social', '.footer-copyright'], {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });
  }, { scope: container });

  return (
    <section id="contact" ref={container} className="relative py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-[#030303] border-t border-grid-line/50 overflow-hidden flex flex-col items-center justify-center min-h-[70vh]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-electric-blue/5 via-transparent to-transparent pointer-events-none"></div>
      
      <div className="z-10 w-full flex flex-col items-center justify-center mt-12">
        {/* Massive Headline */}
        <div className="flex flex-col items-center justify-center text-6xl md:text-[8rem] font-black uppercase leading-[0.9] tracking-tighter text-center">
          <div className="overflow-hidden">
            <div className="footer-word text-gray-100">LET'S BUILD</div>
          </div>
          <div className="overflow-hidden">
            <div className="footer-word text-gray-100">SOMETHING</div>
          </div>
          <div className="overflow-hidden pb-4 md:pb-8">
            <div className="footer-word bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent">
              SCALABLE
            </div>
          </div>
        </div>
        
        {/* Clean Social Links */}
        <div className="footer-social text-xs md:text-sm font-bold tracking-[0.2em] text-gray-400 uppercase flex flex-wrap justify-center gap-8 md:gap-12 mt-16 md:mt-24">
          <a href="https://github.com/davebulner" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
            GITHUB
          </a>
          <a href="https://linkedin.com/in/maleesha-bulner06ab4a212" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
            LINKEDIN
          </a>
          <a href="mailto:davebulner3@gmail.com" className="hover:text-white transition-colors duration-300">
            EMAIL
          </a>
        </div>
      </div>
      
      {/* Copyright Text */}
      <div className="footer-copyright absolute bottom-0 w-full text-xs text-gray-600 mt-24 mb-8 text-center">
        © {new Date().getFullYear()} Dave Bulner // Built for performance
      </div>
    </section>
  );
}
