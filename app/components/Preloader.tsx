"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const lineRef = useRef<SVGLineElement>(null);
  const anRef = useRef<SVGTextElement>(null);
  const subRef = useRef<SVGTextElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // 1. Initial State
    gsap.set([anRef.current, subRef.current], { opacity: 0, y: 15 });
    
    // We let GSAP handle the scale and origin, and bring the opacity back to 1 
    // since we hid it in the HTML below to prevent the flash.
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "center", opacity: 1 });

    // 2. The Formation Sequence
    tl.to(lineRef.current, { 
        scaleX: 1, 
        duration: 0.8, 
        ease: "power3.out" 
      }) 
      .to(anRef.current, { 
        opacity: 1, // Fixed from 3 to 1
        y: 0, 
        duration: 0.8, 
        ease: "power2.out" 
      }, "-=0.4") 
      .to(subRef.current, { 
        opacity: 1, // Fixed from 3 to 1
        y: 0, 
        duration: 0.6, 
        ease: "power2.out" 
      }, "-=0.4") 
      
      // 3. Brief hold to admire the logo
      .to({}, { duration: 0.5 }) 
      
      // 4. Reveal the site
      .to(containerRef.current, { 
        opacity: 0, 
        duration: 1, 
        ease: "power2.inOut" 
      })
      .set(containerRef.current, { display: "none" }); 

  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#363636]/50 backdrop-blur-lg"
    >
      <svg 
        viewBox="0 0 200 200" 
        className="w-48 h-48 md:w-64 md:h-64 object-contain"
        aria-label="Anuradha Naik Associates Logo"
      >
        <text 
          ref={anRef} 
          style={{ opacity: 0, transform: 'translateY(15px)' }}
          x="100" y="115" 
          fontFamily="Georgia, 'Times New Roman', serif" 
          fontSize="80" fill="#F5F1E1" 
          textAnchor="middle" fontStyle="italic"
        >
          A<tspan fill="#7A9D82">N</tspan>
        </text>
        
        {/* FIX: Just opacity: 0. No messy inline CSS transforms. */}
        {/* Also using the wider 20 to 180 coordinates so it frames the text perfectly */}
        <line 
          ref={lineRef} 
          style={{ opacity: 0 }}
          x1="20" y1="135" x2="180" y2="135" 
          stroke="#7A9D82" strokeWidth="2" 
        />
        
        <text 
          ref={subRef} 
          style={{ opacity: 0, transform: 'translateY(15px)' }}
          x="100" y="155" 
          fontFamily="Arial, Helvetica, sans-serif" 
          fontSize="12" fontWeight="normal" 
          fill="#F5F1E1" textAnchor="middle" letterSpacing="4"
        >
          ASSOCIATES
        </text>
      </svg>
    </div>
  );
}