"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FloralTransition() {
  const containerRef = useRef<HTMLElement>(null);
  const baseFlowerRef = useRef<HTMLImageElement>(null);
  const coreCirclesRef = useRef<SVGGElement>(null);
  const starLinesRef = useRef<SVGGElement>(null);
  const outerRingsRef = useRef<SVGGElement>(null);
  
  const finalTextRef = useRef<HTMLDivElement>(null);
  const finalOverlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Continuous slow rotation for the flower base
    gsap.to(baseFlowerRef.current, {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: "none",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=450%", // Extended slightly to give the blackout breathing room
        scrub: 1,
        pin: true,
      },
    });

    // --- PHASE 1: THE THEATRICAL BLACKOUT ---
    // The section starts cream (#f5f1e1), then completely drops to pure black.
    tl.to(containerRef.current, {
      backgroundColor: "#000000",
      duration: 1.5,
      ease: "power2.inOut"
    })

    // --- PHASE 2: THE ILLUMINATION ---
    // The room softens to the charcoal theme while the flower fades into view.
    .to(containerRef.current, {
      backgroundColor: "#2c2c2e",
      duration: 1.5,
      ease: "power2.out"
    })
    .fromTo(baseFlowerRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 2 },
      "<" // Syncs the flower appearing with the room softening
    )

    // --- PHASE 3: CORE ARCHITECTURE ---
    .fromTo(coreCirclesRef.current, 
      { scale: 0, opacity: 0, transformOrigin: "center" },
      { scale: 1, opacity: 1, duration: 2 },
      "-=0.5" 
    )
    
    // --- PHASE 4: BLUEPRINT DRAW ---
    .fromTo(starLinesRef.current,
      { strokeDasharray: 2000, strokeDashoffset: 2000, opacity: 0 },
      { strokeDashoffset: 0, opacity: 1, duration: 3 }
    )

    // --- PHASE 5: OUTER RINGS LOCK ---
    .fromTo(outerRingsRef.current,
      { scale: 1.1, opacity: 0, transformOrigin: "center", rotation: -15 },
      { scale: 1, opacity: 1, rotation: 0, duration: 3 }
    )

    // --- THE FINALE ---
    .to([baseFlowerRef.current, coreCirclesRef.current, starLinesRef.current, outerRingsRef.current], {
      opacity: 0.1,
      filter: "blur(8px)",
      duration: 2,
    })
    .fromTo(finalTextRef.current, 
      { y: 40, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 2 },
      "-=1.5"
    )
    .to(finalOverlayRef.current, {
      opacity: 1,
      duration: 2,
    }, "+=1");

  }, { scope: containerRef });

  return (
    // Starts with the Cream background to perfectly touch the section above it
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#f5f1e1] flex items-center justify-center">
      
      {/* LAYER 1: The Flower (Starts invisible) */}
      <img
        ref={baseFlowerRef}
        src="/images/floralFlower.png" 
        alt="Natural Base"
        className="absolute w-[60vh] h-[60vh] object-contain opacity-0"
        style={{ 
          WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 70%)',
          maskImage: 'radial-gradient(circle, black 40%, transparent 70%)',
        }}
      />

      {/* LAYER 2: The Geometric Blueprint */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 800 800" className="w-[70vh] h-[70vh] md:w-[80vh] md:h-[80vh] overflow-visible">
          {/* Group 1: Outer Rings & Coordinates */}
          <g ref={outerRingsRef} stroke="#f5f1e1" strokeWidth="1" fill="none" opacity="0">
            <circle cx="400" cy="400" r="350" />
            <circle cx="400" cy="400" r="300" strokeDasharray="10 10" />
            <circle cx="400" cy="400" r="380" stroke="#7a9d82" strokeWidth="0.5" />
            <text x="400" y="25" fill="#f5f1e1" fontSize="12" textAnchor="middle" className="uppercase tracking-widest opacity-60">A1-Structural</text>
            <text x="400" y="790" fill="#f5f1e1" fontSize="12" textAnchor="middle" className="uppercase tracking-widest opacity-60">B1-Axis</text>
          </g>

          {/* Group 2: Intersecting Lines & Measurements */}
          <g ref={starLinesRef} stroke="#f5f1e1" strokeWidth="1.5" fill="none" opacity="0">
            <path d="M400,50 L703,225 L703,575 L400,750 L97,575 L97,225 Z" />
            <path d="M400,100 L650,250 L650,550 L400,700 L150,550 L150,250 Z" />
            <line x1="400" y1="50" x2="400" y2="750" strokeWidth="0.5" strokeDasharray="5 5" />
            <line x1="100" y1="400" x2="700" y2="400" strokeWidth="0.5" strokeDasharray="5 5" />
            <text x="520" y="300" fill="#f5f1e1" fontSize="10" className="font-mono">Ø 60mm</text>
          </g>

          {/* Group 3: Core Geometry */}
          <g ref={coreCirclesRef} stroke="#f5f1e1" strokeWidth="1" fill="none" opacity="0">
            <circle cx="400" cy="400" r="50" />
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <circle 
                key={angle}
                cx={400 + 100 * Math.cos((angle * Math.PI) / 180)} 
                cy={400 + 100 * Math.sin((angle * Math.PI) / 180)} 
                r="100" 
              />
            ))}
          </g>
        </svg>
      </div>

      {/* LAYER 3: Finale Brand Text */}
      <div ref={finalTextRef} className="absolute z-20 text-center opacity-0 pointer-events-none">
        <h2 className="text-[#f5f1e1] font-serif text-4xl md:text-6xl lg:text-7xl tracking-tighter italic">
          Architecture Redefined
        </h2>
        <div className="w-16 h-[1px] bg-[#7a9d82] mx-auto mt-8" />
      </div>

      {/* LAYER 4: Final Blackout Overlay */}
      <div ref={finalOverlayRef} className="absolute inset-0 bg-black opacity-0 z-30 pointer-events-none" />

    </section>
  );
}