"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger so GSAP can listen to the window scrolling
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Allows you to stagger elements if they are side-by-side
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      containerRef.current,
      { 
        y: 50, 
        opacity: 0 
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          // Triggers the animation when the top of the element is 85% down the screen
          start: "top 85%", 
          // "play none none none" means it plays once and stays visible.
          // Change to "play none none reverse" if you want it to hide again when scrolling up!
          toggleActions: "play none none none", 
        },
      }
    );
  }, { scope: containerRef });

  return (
    // style={{ opacity: 0 }} prevents the Next.js Flash of Unstyled Content
    <div ref={containerRef} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}