"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript, SiNodedotjs, SiDocker, SiMysql, SiPostgresql, SiGithub, SiVercel, SiLaravel, SiAngular } from "react-icons/si";

const matrixItemsData = [
  { icon: SiNextdotjs, color: "#ededed" },
  { icon: SiReact, color: "#61DAFB" },
  { icon: SiTailwindcss, color: "#06B6D4" },
  { icon: SiTypescript, color: "#3178C6" },
  { icon: SiNodedotjs, color: "#339933" },
  { icon: SiDocker, color: "#2496ED" },
  { icon: SiMysql, color: "#4479A1" },
  { icon: SiPostgresql, color: "#336791" },
  { icon: SiGithub, color: "#8b949e" },
  { icon: SiVercel, color: "#ededed" },
  { icon: SiLaravel, color: "#FF2D20" },
  { icon: SiAngular, color: "#DD0031" }
];
const matrixSyntax = ["{ }", "< />", "=>", "[]", "();", "&&", "||", "${ }", "===", "++", "??"];
const syntaxColors = ["#61DAFB", "#06B6D4", "#339933", "#3178C6", "#a8b2d1", "#8b949e"];

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const globeRef = useRef<HTMLDivElement>(null);

  // Generate matrix rain elements once
  const matrixItems = useRef([...Array(120)].map((_, i) => {
    const isIcon = Math.random() > 0.5;
    const itemData = matrixItemsData[Math.floor(Math.random() * matrixItemsData.length)];
    const text = matrixSyntax[Math.floor(Math.random() * matrixSyntax.length)];
    const textColor = syntaxColors[Math.floor(Math.random() * syntaxColors.length)];
    const left = Math.floor(Math.random() * 100);
    return { id: i, isIcon, Icon: itemData.icon, iconColor: itemData.color, text, textColor, left };
  })).current;

  const handleBtnEnter = (e: React.MouseEvent) => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.3, ease: "power2.out" });
  const handleBtnLeave = (e: React.MouseEvent) => gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: "power2.out" });

  useGSAP(() => {
    // 3D Wireframe Rings Animation
    const rings = gsap.utils.toArray('.wireframe-ring');
    if (rings.length > 0) {
      gsap.to(rings[0] as Element, { rotateX: 360, rotateY: 180, duration: 40, repeat: -1, ease: "linear" });
      gsap.to(rings[1] as Element, { rotateX: -360, rotateY: -180, duration: 50, repeat: -1, ease: "linear" });
      gsap.to(rings[2] as Element, { rotateX: 180, rotateY: 360, duration: 60, repeat: -1, ease: "linear" });
      gsap.to(rings[3] as Element, { rotateX: -180, rotateY: -360, duration: 70, repeat: -1, ease: "linear" });
    }

    // Matrix Rain Animation
    gsap.utils.toArray(".matrix-item").forEach((item: any) => {
      gsap.fromTo(item, 
        { y: -100, opacity: 0 },
        {
          y: window.innerHeight + 100,
          opacity: "random(0.4, 1)",
          duration: "random(5, 15)",
          repeat: -1,
          delay: "random(0, 10)",
          ease: "none"
        }
      );
    });

    // Floating Data Particles
    gsap.to(".data-particle", {
      y: "random(-100, 100)",
      x: "random(-50, 50)",
      opacity: "random(0.1, 0.4)",
      scale: "random(0.8, 1.2)",
      duration: "random(10, 20)",
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      stagger: {
        each: 0.1,
        from: "random"
      }
    });

    // Magnetic Globe Interactivity
    const xTo = gsap.quickTo(globeRef.current, "rotationY", { duration: 0.8, ease: "power3" });
    const yTo = gsap.quickTo(globeRef.current, "rotationX", { duration: 0.8, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      const xNorm = (e.clientX / window.innerWidth) * 2 - 1;
      const yNorm = (e.clientY / window.innerHeight) * 2 - 1;
      xTo(xNorm * 20);
      yTo(-yNorm * 20);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const tl = gsap.timeline();

    tl.from(".reveal-text", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power4.out",
      delay: 0.2,
    })
    .from(".reveal-subtext", {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=0.5")
    .from(".hero-line", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.2,
      ease: "power3.inOut",
    }, "-=0.8");

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#030303]">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" style={{ clipPath: 'inset(0)' }}>
        
        {/* Extremely faint grid so it doesn't wash out the black */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Matrix Tech Rain */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-100 md:mix-blend-screen">
          {matrixItems.map((item, idx) => (
            <div 
              key={item.id} 
              className={`matrix-item absolute top-0 font-mono text-base md:text-xl items-center justify-center opacity-0 md:drop-shadow-[0_0_8px_currentColor] ${idx % 3 !== 0 ? 'hidden md:flex' : 'flex'}`}
              style={{ 
                left: `${item.left}%`, 
                willChange: 'transform',
                color: item.isIcon ? item.iconColor : item.textColor
              }}
            >
              {item.isIcon 
                ? <item.Icon className="w-6 h-6 md:w-8 md:h-8" /> 
                : <span className="font-bold">{item.text}</span>
              }
            </div>
          ))}
        </div>

        {/* Floating Data Particles */}
        <div className="absolute inset-0 hidden md:block">
          {[...Array(30)].map((_, idx) => (
            <div 
              key={idx}
              className="data-particle absolute text-white/[0.03] font-mono text-[10px] md:text-xs"
              style={{
                left: `${(idx * 23) % 100}%`,
                top: `${(idx * 37) % 100}%`,
              }}
            >
              {idx % 4 === 0 ? '+' : idx % 4 === 1 ? '•' : idx % 4 === 2 ? '0' : '1'}
            </div>
          ))}
        </div>

        {/* Animated 3D Wireframe Architecture */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none" style={{ perspective: '1000px' }}>
          <div ref={globeRef} className="relative w-[120vw] h-[120vw] md:w-[70vw] md:h-[70vw]" style={{ transformStyle: 'preserve-3d' }}>
            
            {/* Core Node */}
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_30px_rgba(255,255,255,1)]"></div>
            
            <div className="wireframe-ring absolute inset-0 rounded-full border border-white/20"></div>
            <div className="wireframe-ring absolute inset-0 rounded-full border border-white/20"></div>
            <div className="wireframe-ring absolute inset-0 rounded-full border border-white/10 border-dashed">
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
            </div>
            <div className="wireframe-ring absolute inset-0 rounded-full border border-white/10 border-dotted">
              <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-white rounded-full transform -translate-x-1/2 translate-y-1/2 shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mt-16 md:mt-24 px-6 md:px-12 lg:px-24">
        <h1 className="font-black tracking-tighter leading-[0.85] mb-8 drop-shadow-[0_0_30px_rgba(0,0,0,1)] md:drop-shadow-none">
          <div className="overflow-hidden pb-4">
            <span className="reveal-text block text-foreground text-[16vw] sm:text-[14vw] md:text-[12vw] lg:text-[10rem]">DAVE BULNER</span>
          </div>
          <div className="overflow-hidden pb-2 mt-1 md:mt-0">
            <span className="reveal-text block text-gray-300 md:text-gray-600 text-[9vw] sm:text-[7vw] md:text-7xl lg:text-8xl">
              <span className="bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent inline-block">FULL-STACK</span> ENGINEER
            </span>
          </div>
        </h1>

        <div className="hero-line h-px w-full max-w-3xl bg-grid-line my-12 relative">
          <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 blur-[2px]"></div>
          <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600"></div>
        </div>

        <div className="overflow-hidden max-w-2xl drop-shadow-[0_0_15px_rgba(0,0,0,1)] md:drop-shadow-none">
          <p className="reveal-subtext text-gray-200 md:text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            Delivering <span className="text-white md:text-foreground font-medium">end-to-end commercial web platforms</span> with uncompromising performance. From <span className="text-white md:text-foreground font-medium">modular backend schemas</span> to responsive, high-fidelity interfaces, I build digital infrastructure designed for scale.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-8 relative z-10 w-full sm:w-auto">
          <a 
            href="#projects" 
            onMouseEnter={handleBtnEnter}
            onMouseLeave={handleBtnLeave}
            className="reveal-subtext w-full sm:w-auto text-center inline-block bg-white text-black rounded-full px-6 py-3 font-bold tracking-wide transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            View Projects
          </a>
          <a 
            href="/RESUME_OF_S_M_BULNER.pdf" 
            download="RESUME_OF_S_M_BULNER.pdf"
            target="_blank" 
            rel="noopener noreferrer" 
            onMouseEnter={handleBtnEnter}
            onMouseLeave={handleBtnLeave}
            className="reveal-subtext w-full sm:w-auto text-center inline-block bg-transparent border border-white/20 text-white rounded-full px-6 py-3 font-bold tracking-wide transition-colors duration-300 hover:bg-white/5"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
