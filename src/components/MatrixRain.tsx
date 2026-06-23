"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { 
  SiNextdotjs, SiReact, SiTailwindcss, SiTypescript, 
  SiNodedotjs, SiDocker, SiMysql, SiPostgresql, 
  SiGithub, SiVercel, SiLaravel, SiAngular 
} from "react-icons/si";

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

export default function MatrixRain() {
  const container = useRef<HTMLDivElement>(null);

  // Generate matrix rain elements once
  const matrixItems = useRef([...Array(120)].map((_, i) => {
    const isIcon = Math.random() > 0.5;
    const itemData = matrixItemsData[Math.floor(Math.random() * matrixItemsData.length)];
    const text = matrixSyntax[Math.floor(Math.random() * matrixSyntax.length)];
    const textColor = syntaxColors[Math.floor(Math.random() * syntaxColors.length)];
    const left = Math.floor(Math.random() * 100);
    return { id: i, isIcon, Icon: itemData.icon, iconColor: itemData.color, text, textColor, left };
  })).current;

  useGSAP(() => {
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
  }, { scope: container });

  return (
    <div ref={container} className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-100 md:mix-blend-screen">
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
  );
}
