"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Advanced GSAP Physics
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial Dropdown
    gsap.from(navRef.current, {
      y: -100,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.2,
      clearProps: "transform"
    });

    // Glowing Pulse CTA
    gsap.to(".cta-btn", {
      boxShadow: "0px 0px 20px 2px rgba(255,255,255,0.4)",
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "sine.inOut"
    });

    // Scroll & Glassmorphism
    ScrollTrigger.create({
      start: "top top",
      end: 99999,
      onUpdate: (self) => {
        // Toggle Glassmorphism (Stronger blur and opacity to prevent text overlap)
        if (self.scroll() > 50) {
          navRef.current?.classList.add("backdrop-blur-lg", "bg-[#030303]/95");
          navRef.current?.classList.remove("bg-transparent");
        } else {
          navRef.current?.classList.add("bg-transparent");
          navRef.current?.classList.remove("backdrop-blur-lg", "bg-[#030303]/95");
        }
      }
    });
  }, { scope: navRef });

  // Mobile Menu Overlay Animation
  useGSAP(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, { y: "0%", duration: 0.6, ease: "power4.inOut" });
      gsap.fromTo(".mobile-link", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2, ease: "power3.out" }
      );
    } else {
      gsap.to(overlayRef.current, { y: "-100%", duration: 0.6, ease: "power4.inOut" });
    }
  }, [isOpen]);

  // Magnetic Link Handlers
  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * 0.4, y: y * 0.4, duration: 0.3, ease: "power2.out" });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  };

  // CTA Hover Elasticity
  const handleCTAEnter = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  };
  const handleCTALeave = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.3)" });
  };

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-transparent transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
          
          <a href="/" className="relative z-[60] text-xl md:text-2xl font-black tracking-tighter text-white hover:text-gray-400 transition-colors">
            DAVE <span className="bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent inline-block">BULNER</span>
          </a>
          
          <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] uppercase">
            {["Projects", "Toolkit", "Experience"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-gray-400 hover:text-white transition-colors inline-block"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                {item}
              </a>
            ))}
            
            <a 
              href="#contact" 
              className="cta-btn inline-block bg-white text-black px-6 py-3 rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
              onMouseEnter={handleCTAEnter}
              onMouseLeave={handleCTALeave}
            >
              Get in Touch
            </a>
          </div>

          <button 
            className="md:hidden relative z-[60] text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`block h-0.5 w-full bg-white transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-full bg-white transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div 
        ref={overlayRef} 
        className="fixed inset-0 z-[45] bg-[#030303] flex flex-col justify-center items-center -translate-y-full"
      >
        <div className="flex flex-col gap-8 text-center">
          {["Projects", "Toolkit", "Experience", "Contact"].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="mobile-link text-4xl font-black tracking-tighter uppercase text-white hover:text-gray-400 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
