"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Ensure ScrollTrigger is registered
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function GatewayTransition() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // We create a GSAP timeline that is strictly tied to the scroll position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top", // Starts exactly when this section hits the top of the screen
        end: "+=150%", // Pins it there for 1.5x the height of the screen to give plenty of time to zoom
        scrub: true, // "Scrub" means the animation goes forward and backward with the scroll wheel!
        pin: true, // This locks the screen in place until the animation finishes
      },
    });

    // 1. Zoom the image WAY in (like walking through the door)
    tl.to(imageRef.current, {
      scale: 2.5, // Adjust this number. Higher = deeper zoom.
      ease: "none", // Use "none" for scrubbed scroll animations so it feels exactly 1-to-1 with the mouse
    }, 0) // The '0' means start this exactly at the beginning of the timeline
    
    // 2. Fade out the text as we walk "past" it
    .to(textRef.current, {
      opacity: 0,
      scale: 1.2,
      ease: "none",
    }, 0)

    // 3. Optional: Darken the overlay slightly at the very end to transition into your next dark section (like the Portfolio)
    .to(overlayRef.current, {
      opacity: 0.8,
      ease: "none",
    }, 0);

  }, { scope: containerRef });

  return (
    // The container needs to be exactly h-screen so it perfectly fills the viewport when pinned
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#363636]">
      
      {/* The Background Image that will scale */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center will-change-transform"
        style={{
          // Find an image from the document of an archway, door, or deep corridor!
          backgroundImage: 'url(/images/scroolEntrance.png)', 
          transformOrigin: '50% 70%', // Ensures it zooms directly into the middle
        }}
      />

      {/* A dark overlay that we can control */}
      <div 
        ref={overlayRef} 
        className="absolute inset-0 bg-[#363636]/30"
      ></div>

      {/* Centered Text to guide the user */}
      <div 
        ref={textRef}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-6"
      >
        <p className="text-[#f5f1e1] font-serif text-3xl md:text-5xl lg:text-6xl tracking-wide max-w-4xl drop-shadow-xl">
          Step into the history.
        </p>
        <p className="text-[#f5f1e1]/80 text-sm tracking-[0.3em] uppercase mt-6">
          Scroll to enter
        </p>
      </div>

    </section>
  );
}