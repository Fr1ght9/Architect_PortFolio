"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollReveal from "../components/ScrollReveal";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const blueprintLayerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" }
    });

    // 1. Initial setup to hold back the image and text blocks initially
    gsap.set(bgImageRef.current, { opacity: 0, scale: 1.08 });

    // 2. Step 1: Draw the Palace Silhouette & Structural Grid lines
    tl.fromTo(".palace-draft-line", 
      { strokeDashoffset: 1500 },
      { 
        strokeDashoffset: 0, 
        duration: 2.2, 
        stagger: 0.08,
      }
    )

    // 3. Step 2: Smoothly transition the actual photo into view
    .to(bgImageRef.current, {
      opacity: 0.45, // Keeps it beautifully muted behind your text
      scale: 1,
      duration: 2.5,
      ease: "power2.out"
    }, "-=1.0") // Starts fading in while the final lines are finishing their draw

    // 4. Step 3: Gently dim the intensity of the blueprint lines so they don't fight with the typography
    .to(".palace-draft-line", {
      opacity: 0.25,
      duration: 1.5
    }, "-=1.5");

    // 5. Mouse Move Parallax (Adds interactive physical depth behind your typography)
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgImageRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xMove = (clientX / innerWidth - 0.5) * -15;
      const yMove = (clientY / innerHeight - 0.5) * -15;

      gsap.to(bgImageRef.current, {
        x: xMove,
        y: yMove,
        duration: 1.2,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden bg-[#f5f1e1]"
    >
      
      {/* LAYER 1: The Smooth-Loading Falaknuma Palace Photograph */}
      <div className="absolute inset-0 w-full h-full will-change-transform" ref={bgImageRef}>
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(/images/falaknuma-palace.png)',
          }}
        />
        {/* Soft gradient shield to guarantee typography remains perfectly legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f5f1e1] via-[#f5f1e1]/85 to-transparent"></div>
      </div>

      {/* LAYER 2: The Architectural Facade Blueprint Overlays */}
      <div ref={blueprintLayerRef} className="absolute inset-0 w-full h-full z-10 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#7a9d82" strokeWidth="0.75" fill="none" opacity="0.6">
            
            {/* Symmetrical Center Axis Grid Line */}
            <line x1="960" y1="0" x2="960" y2="1080" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" strokeWidth="0.5" />
            
            {/* Horizon/Ground Alignment Axis Line */}
            <line x1="0" y1="700" x2="1920" y2="700" className="palace-draft-line" strokeDasharray="1920" strokeDashoffset="1920" strokeWidth="0.5" />

            {/* Simulated Falaknuma Palace Neoclassical Facade Outlines */}
            {/* The Grand Central Pediment (Triangle Roof) */}
            <path d="M760,400 L960,300 L1160,400 Z" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" strokeWidth="1.5" />
            
            {/* Main Architrave Roofline Blocks */}
            <path d="M400,400 L1520,400" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            <path d="M400,420 L1520,420" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            
            {/* Symmetrical Neoclassical Support Columns (Left and Right Balance) */}
            <line x1="450" y1="420" x2="450" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            <line x1="600" y1="420" x2="600" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            <line x1="750" y1="420" x2="750" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            
            <line x1="1170" y1="420" x2="1170" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            <line x1="1320" y1="420" x2="1320" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />
            <line x1="1470" y1="420" x2="1470" y2="700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" />

            {/* Central Grand Entrance Portal Grid */}
            <path d="M860,700 L860,500 A100,100 0 0,1 1060,500 L1060,700" className="palace-draft-line" strokeDasharray="1500" strokeDashoffset="1500" strokeWidth="1.25" />

            {/* Technical Calibration Grid Dots */}
            <circle cx="960" cy="300" r="4" className="palace-draft-line" strokeDasharray="50" strokeDashoffset="50" />
            <text x="975" y="295" fill="#7a9d82" fontSize="10" className="font-mono tracking-widest opacity-40">FACADE_ELEV_01</text>
          </g>
        </svg>
      </div>

      {/* LAYER 3: Main Editorial Text Content Block */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 flex items-center">
        <div className="max-w-4xl md:pl-[4%]">
          
          <ScrollReveal delay={2.5} className="mb-6">
            <p className="text-[#7a9d82] font-semibold text-xs md:text-sm tracking-[0.3em] uppercase font-mono">
              Heritage Conservation & Sustainable Design
            </p>
          </ScrollReveal>

          <ScrollReveal delay={2.7}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#363636] mb-6 leading-[1.1] tracking-tight">
              Beauty <span className="italic font-normal text-[#bf5c3e]">Objectified</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={2.9}>
            <p className="text-base md:text-lg text-[#363636]/90 max-w-2xl mb-10 leading-relaxed font-sans">
              Exploring the convergence of traditional Indian architecture, material intelligence, and integrated design. Discover how heritage conservation principles inform sustainable, authentic solutions for contemporary spaces.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={3.1} className="flex flex-row gap-8 pointer-events-auto">
            <button className="text-[#363636] text-xs uppercase tracking-widest font-semibold font-mono border-b border-[#bf5c3e] pb-1 hover:text-[#bf5c3e] transition-colors duration-300">
              Explore Materials →
            </button>
            <button className="text-[#363636]/60 text-xs uppercase tracking-widest font-semibold font-mono pb-1 hover:text-[#363636] transition-colors duration-300">
              Learn More
            </button>
          </ScrollReveal>

        </div>
      </div>

      {/* Scroll Indicator Icon */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <ScrollReveal delay={3.3}>
          <svg 
            className="w-5 h-5 text-[#7a9d82] animate-bounce" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </ScrollReveal>
      </div>
      
    </section>
  );
}