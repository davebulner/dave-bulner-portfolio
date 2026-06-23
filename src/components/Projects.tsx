"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import partyImg from "@/app/assets/party.png";
import dissImg from "@/app/assets/diss.png";
import tsgImg from "@/app/assets/tsg.png";
import ticketImg from "@/app/assets/ticket.png";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const projects = [
  {
    title: "Party Decoration Melbourne",
    subtitle: "Event Equipment & Management",
    ping: 12,
    description: "Developed a responsive business and event management platform. Implemented dynamic content updates, form handling, and reliable backend database modules for event equipment sales.",
    tags: ["Laravel", "PHP", "Blade", "Tailwind CSS", "MySQL", "Git"],
    image: partyImg.src,
    liveUrl: "https://partydecormelbourne.com.au",
    snippet: `// InquiryController.php
public function store(StoreInquiryRequest $request)
{
    $validated = $request->validated();
    
    Inquiry::create($validated);
    
    return response()->json([
        'message' => 'Inquiry received successfully.',
        'status' => 200
    ]);
}`
  },
  {
    title: "Dissanayake Enterprises",
    subtitle: "Automotive E-Commerce Platform",
    ping: 8,
    description: "Engineered an end-to-end commercial spare parts e-commerce platform optimized to sort, catalog, and query massive relational inventory systems dynamically. Built robust cart managers and advanced filtration systems.",
    tags: ["Laravel", "PHP", "Blade", "Tailwind CSS", "MySQL", "Git"],
    image: dissImg.src,
    liveUrl: "https://dissanayakeent.com",
    snippet: `// Inventory Query
$parts = Part::whereHas('category', function($q) use ($categoryId) {
    $q->where('id', $categoryId);
})->whereHas('supplier', function($q) {
    $q->where('is_active', true);
})->where('stock', '>', 0)
  ->with('pricing')
  ->get();`
  },
  {
    title: "TSG Advertising",
    subtitle: "High-Performance Agency Site",
    ping: 5,
    description: "Built an ultra-responsive, mobile-optimized advertising agency website. Engineered for maximum SEO performance and fast content delivery using modern edge-routing.",
    tags: ["Next.js 16", "React", "Tailwind CSS", "TypeScript", "Vercel"],
    image: tsgImg.src,
    liveUrl: "https://thesrigags.com",
    snippet: `// app/layout.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const data = await fetchSeoData(params.slug);
  return {
    title: \`\${data.title} | TSG\`,
    description: data.description,
    openGraph: {
      images: [data.ogImage],
    },
  };
}`
  },
  {
    title: "TicketsGrid",
    subtitle: "High-Concurrency Event Ticketing",
    ping: 4,
    description: "Specialized event ticketing platform architected to handle massive concurrent checkouts, real-time inventory locking, and complex state management across distributed sessions.",
    tags: ["Next.js", "React", "Prisma", "PostgreSQL"],
    image: ticketImg.src,
    liveUrl: "https://test.ticketsgrid.com",
    snippet: `// schema.prisma
model Event {
  id       String   @id @default(uuid())
  tickets  Ticket[]
}

model Ticket {
  id      String           @id @default(uuid())
  eventId String
  event   Event            @relation(fields: [eventId], references: [id])
  lock    ReservationLock?
}

model ReservationLock {
  id       String   @id @default(uuid())
  ticketId String   @unique
  ticket   Ticket   @relation(fields: [ticketId], references: [id])
  expires  DateTime
}`
  }
];

export default function Projects() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.project-card');
    
    gsap.from(cards, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    // Mobile Auto-Trigger for Card Physics
    cards.forEach((card: any) => {
      const activate = () => {
        if (window.matchMedia("(hover: none)").matches) {
          card.classList.add("is-active");
          gsap.to(card, { rotateX: 10, rotateY: -5, scale: 1.02, duration: 0.5, ease: "power2.out" });
          const content = card.querySelector('.card-content');
          if (content) gsap.to(content, { x: -5, y: -5, duration: 0.5, ease: "power2.out" });
        }
      };

      const deactivate = () => {
        if (window.matchMedia("(hover: none)").matches) {
          card.classList.remove("is-active");
          gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 1, ease: "elastic.out(1, 0.3)" });
          const content = card.querySelector('.card-content');
          if (content) gsap.to(content, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
        }
      };

      ScrollTrigger.create({
        trigger: card,
        start: "top center",
        end: "bottom center",
        onEnter: activate,
        onLeave: deactivate,
        onEnterBack: activate,
        onLeaveBack: deactivate
      });
    });

    gsap.from('.projects-header', {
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
  }, { scope: container });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize coordinates between -1 and 1
    const xNorm = (x / rect.width) * 2 - 1;
    const yNorm = (y / rect.height) * 2 - 1;
    
    // Tilt the whole card
    gsap.to(card, {
      rotateX: -yNorm * 8,
      rotateY: xNorm * 8,
      scale: 1.02,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
    });

    // Translate the parallax content
    const content = card.querySelector('.card-content');
    if (content) {
      gsap.to(content, {
        x: xNorm * 10,
        y: yNorm * 10,
        duration: 0.5,
        ease: "power2.out"
      });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    
    // Reset card tilt
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 1,
      ease: "elastic.out(1, 0.3)"
    });

    // Reset parallax content
    const content = card.querySelector('.card-content');
    if (content) {
      gsap.to(content, {
        x: 0,
        y: 0,
        duration: 1,
        ease: "elastic.out(1, 0.3)"
      });
    }
  };

  return (
    <section id="projects" ref={container} className="py-24 md:py-32 lg:py-48 px-6 md:px-12 lg:px-24 bg-[#030303] relative z-10 border-t border-grid-line/50" style={{ perspective: '2000px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 projects-header">
          <h2 className="text-[10vw] sm:text-4xl md:text-6xl font-black mb-6 text-foreground flex flex-col md:flex-row md:items-center gap-2 md:gap-6 tracking-tighter uppercase leading-[0.85] md:leading-normal">
            <span className="text-gray-100 font-mono text-lg md:text-2xl tracking-[0.2em] uppercase font-bold">01.</span>
            <span className="flex flex-wrap gap-x-3 md:gap-x-4">
              <span>SHIPPED</span>
              <span className="bg-gradient-to-r from-blue-200 via-gray-400 to-gray-600 bg-clip-text text-transparent inline-block">PROJECTS</span>
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-xl">
            Production-ready web ecosystems I have built and launched for businesses. These applications showcase my ability to translate complex client requirements into high-performance logic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="project-card group relative border border-white/10 bg-white/[0.02] hover:border-white/20 [&.is-active]:border-white/20 transition-colors duration-500 flex flex-col rounded-xl will-change-transform transform-style-3d"
            >
              {/* Telemetry Pulse UI Pill */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full pointer-events-none">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase">Ping: {project.ping}ms</span>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-white/10 group-[.is-active]:bg-white/10 transition-colors duration-500 pointer-events-none"></div>
              
              {/* Image Area */}
              <div className="aspect-video w-full relative overflow-hidden border-b border-grid-line">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              </div>

              {/* Parallax Content Wrapper */}
              <div className="card-content relative z-10 p-8 flex flex-col flex-grow will-change-transform">
                <div className="text-gray-400 font-bold text-xs tracking-[0.2em] mb-3 uppercase">
                  {project.subtitle}
                </div>
                <h3 className="text-2xl font-black tracking-tighter mb-4 text-gray-300 group-hover:text-white group-[.is-active]:text-white transition-colors duration-300 uppercase">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] bg-white/5 px-3 py-1.5 rounded border border-white/10 group-hover:border-white/20 group-[.is-active]:border-white/20 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlighted Live Site CTA */}
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-8 group/btn inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] group-[.is-active]:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  View Live Site
                  <span className="transform transition-transform duration-300 group-hover/btn:translate-x-1 group-[.is-active]:translate-x-1">-&gt;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
