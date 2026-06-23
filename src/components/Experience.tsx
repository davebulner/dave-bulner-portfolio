"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const timelineData = [
  {
    year: "FEB 2024 - FEB 2026",
    role: "Software Engineer (Fast-Tracked from Associate)",
    company: "Blue Lotus Vacations UK (PVT) LTD",
    description: "Spearheaded full-lifecycle development, architecture scaling, and deployment for the core client-facing platform. Optimized stability by refactoring backend processing, integrating server-side validation, and architecting responsive UIs across 15+ high-traffic pages."
  },
  {
    year: "MAY 2022 - FEB 2023",
    role: "Intern Software Engineer",
    company: "Cambio Software Engineering (PVT) LTD",
    description: "Contributed to the feature enhancement and structural stability of core internal enterprise systems. Engineered backend microservices using Spring Boot and Django, and designed data-driven analytical dashboards with Angular."
  },
  {
    year: "2019 - 2023",
    role: "BSc (Hons) in Information Technology (Software Engineering)",
    company: "SLIIT Malabe",
    description: "Specialized in advanced software engineering principles, object-oriented design, relational database systems, and full-lifecycle application architecture."
  }
];

export default function Experience() {
  const container = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Animate the timeline line drawing down
    gsap.fromTo(lineRef.current, 
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        }
      }
    );

    // Animate the nodes and text content revealing
    const nodes = gsap.utils.toArray('.timeline-node');
    nodes.forEach((node: any, i) => {
      gsap.from(node, {
        opacity: 0,
        x: i % 2 === 0 ? -50 : 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    gsap.from('.exp-header', {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });

  }, { scope: container });

  return (
    <section id="experience" ref={container} className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-background relative z-10 border-t border-grid-line/50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-electric-blue/5 via-transparent to-transparent pointer-events-none"></div>
      <div className="max-w-5xl mx-auto relative">
        <div className="mb-24 text-center exp-header">
          <h2 className="text-[10vw] sm:text-4xl md:text-6xl font-black mb-6 text-foreground flex flex-col md:flex-row md:justify-center md:items-center gap-2 md:gap-6 tracking-tighter uppercase leading-[0.85] md:leading-normal text-left md:text-center">
            <span className="text-gray-100 font-mono text-lg md:text-2xl tracking-[0.2em] uppercase font-bold">03.</span>
            <span className="flex flex-wrap gap-x-3 md:gap-x-4 justify-start md:justify-center">
              <span>CAREER</span>
              <span className="bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent inline-block">TRAJECTORY</span>
            </span>
          </h2>
        </div>

        <div className="relative">
          {/* Static subtle line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-grid-line transform md:-translate-x-1/2"></div>
          
          {/* Glowing white/slate line (animated) */}
          <div 
            ref={lineRef}
            className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-200 via-gray-400 to-gray-600 transform md:-translate-x-1/2 shadow-[0_0_15px_rgba(255,255,255,0.3)] z-0"
          ></div>

          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {timelineData.map((item, idx) => (
              <div key={idx} className={`timeline-node flex flex-col md:flex-row items-start md:items-center w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Center Node */}
                <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-black border-2 border-white transform -translate-x-1/2 mt-1 md:mt-0 shadow-[0_0_10px_rgba(255,255,255,0.4)]"></div>

                {/* Content */}
                <div className={`w-full pl-12 md:pl-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <div className="text-gray-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">
                    {item.year}
                  </div>
                  <h3 className="text-2xl font-black tracking-tighter text-gray-300 mb-1 uppercase">
                    {item.role}
                  </h3>
                  <div className="text-gray-500 font-bold text-sm tracking-widest mb-4 uppercase">
                    {item.company}
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
