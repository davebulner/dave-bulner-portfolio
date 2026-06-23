"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SiNextdotjs, SiReact, SiTailwindcss, SiLaravel, SiMysql, SiPostgresql } from "react-icons/si";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const toolkitData = [
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", shadow: "rgba(255,255,255,0.3)" },
  { name: "React", icon: SiReact, color: "#61DAFB", shadow: "rgba(97,218,251,0.3)" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", shadow: "rgba(6,182,212,0.3)" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20", shadow: "rgba(255,45,32,0.3)" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", shadow: "rgba(68,121,161,0.3)" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", shadow: "rgba(51,103,145,0.3)" },
];

export default function Toolkit() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    // 1. Initial State (Flat Grid)
    gsap.set(".tool-card", {
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      z: 0,
      scale: 1,
      transformPerspective: 1000
    });

    // 2. Entrance Stagger
    gsap.from(".tool-wrapper", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    // Header Entrance
    gsap.from('.toolkit-header', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

    // 3. Subtle Continuous Levitation (Organic Breathing)
    // We animate the wrapper so it doesn't conflict with the hover physics on the card
    gsap.to(".tool-wrapper", {
      y: -15,
      rotateX: 4,
      rotateY: -4,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      stagger: {
        each: 0.3,
        from: "random"
      }
    });

    // 3. Premium Magnetic 3D Physics
    const wrappers = gsap.utils.toArray('.tool-wrapper');
    wrappers.forEach((wrapper: any) => {
      const card = wrapper.querySelector('.tool-card');
      const color = card.dataset.color;
      const shadow = card.dataset.shadow;
      const icon = card.querySelector('.tool-icon');
      const text = card.querySelector('.tool-text');

      // Set initial glowing state permanently
      gsap.set(card, {
        boxShadow: `0 0px 20px ${shadow}`,
        borderColor: color,
        backgroundColor: "rgba(255, 255, 255, 0.03)"
      });
      gsap.set(icon, { color: color });
      gsap.set(text, { color: "#ffffff", textShadow: `0 0 10px ${shadow}` });

      const xTo = gsap.quickTo(card, "rotateY", { duration: 0.4, ease: "power2.out" });
      const yTo = gsap.quickTo(card, "rotateX", { duration: 0.4, ease: "power2.out" });

      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        // Calculate mouse position relative to card center (-1 to 1)
        const xNorm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const yNorm = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        xTo(xNorm * 20);  // Tilt horizontally up to 20 degrees
        yTo(-yNorm * 20); // Tilt vertically up to 20 degrees

        // Spotlight/Glare Follower
        const glare = card.querySelector('.card-glare') as HTMLElement;
        if (glare) {
          const localX = e.clientX - rect.left;
          const localY = e.clientY - rect.top;
          glare.style.opacity = "1";
          glare.style.background = `radial-gradient(circle at ${localX}px ${localY}px, ${color}40 0%, transparent 70%)`;
        }
      };

      const activate = () => {
        gsap.to(card, {
          z: 50,
          scale: 1.05,
          boxShadow: `0 20px 40px ${shadow}`,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          duration: 0.4,
          ease: "power2.out"
        });
        
        // 3D Parallax Pop-out
        gsap.to(icon, { z: 60, scale: 1.1, duration: 0.4, ease: "back.out(1.7)" });
        gsap.to(text, { textShadow: `0 0 25px ${shadow}`, z: 30, duration: 0.4, ease: "back.out(1.7)" });
      };

      const deactivate = () => {
        xTo(0);
        yTo(0);
        gsap.to(card, {
          z: 0,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          boxShadow: `0 0px 20px ${shadow}`,
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          duration: 0.6,
          ease: "power3.out"
        });
        
        // Remove glare
        const glare = card.querySelector('.card-glare') as HTMLElement;
        if (glare) glare.style.opacity = "0";

        // Reverse Parallax Pop-out but maintain glow
        gsap.to(icon, { z: 0, scale: 1, duration: 0.4 });
        gsap.to(text, { textShadow: `0 0 10px ${shadow}`, z: 0, duration: 0.4 });
      };

      card.addEventListener("mouseenter", () => {
        activate();
        card.addEventListener("mousemove", handleMouseMove);
      });

      card.addEventListener("mouseleave", () => {
        card.removeEventListener("mousemove", handleMouseMove);
        deactivate();
      });

      // ScrollTrigger for Mobile (Auto-Activate in center)
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top center",
        end: "bottom center",
        onEnter: activate,
        onLeave: deactivate,
        onEnterBack: activate,
        onLeaveBack: deactivate
      });
      
      // Clean up event listeners is handled securely by useGSAP context unmount
    });

  }, { scope: container });

  return (
    <section id="toolkit" ref={container} className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-background relative z-10 border-t border-grid-line/50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32 toolkit-header">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-foreground flex items-center gap-6 tracking-tighter uppercase">
            <span className="text-gray-100 font-mono text-xl md:text-2xl tracking-[0.2em] uppercase font-bold">02.</span>
            Core <span className="bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent inline-block">Toolkit</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-xl">
            The core frameworks and database engines powering my development workflow. Optimized for building robust relational schemas, advanced state managers, and fluid user experiences.
          </p>
        </div>

        <div className="relative w-full flex justify-center" style={{ perspective: "1200px" }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 transform-style-3d w-full max-w-7xl">
            {toolkitData.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <div key={idx} className="tool-wrapper will-change-transform relative z-10 h-full w-full">
                  <div 
                    className="tool-card relative border border-white/10 backdrop-blur-md rounded-2xl p-4 md:p-8 flex flex-col items-center justify-center gap-4 md:gap-6 cursor-pointer will-change-transform h-full w-full aspect-square"
                    style={{ transformStyle: "preserve-3d", backgroundColor: "rgba(255, 255, 255, 0.02)" }}
                    data-color={tool.color}
                    data-shadow={tool.shadow}
                  >
                    <div className="card-glare absolute inset-0 rounded-2xl pointer-events-none opacity-0 transition-opacity duration-300"></div>
                    <div className="tool-icon text-gray-500 w-12 h-12 flex items-center justify-center will-change-transform" style={{ transform: "translateZ(0)" }}>
                      <Icon className="w-full h-full drop-shadow-lg" />
                    </div>
                    <h3 className="tool-text text-gray-400 font-bold tracking-[0.2em] uppercase text-xs md:text-sm text-center will-change-transform" style={{ transform: "translateZ(0)" }}>
                      {tool.name}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
