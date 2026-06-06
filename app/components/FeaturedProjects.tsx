"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollReveal from "../components/ScrollReveal";
// import Image from "next/image"; // Optional: Use Next/Image for heavy photos

const projects = [
  {
    id: 1,
    title: "Falaknuma Palace",
    category: "Heritage Restoration",
    image: "/images/falaknuma-palace.png", 
  },
  {
    id: 2,
    title: "Chowmahalla Palace", 
    category: "Structural Conservation",
    image: "/images/chowmahallaPalace101.png",
  },
  {
    id: 3,
    title: "Qutb Shahi Tombs", 
    category: "Material Integration",
    image: "/images/Qutb_Shahi_Tomb101.png",
  },
];

export default function FeaturedProjects() {
  const [activeImage, setActiveImage] = useState(projects[0].image);

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#f5f1e1] text-[#363636]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: Typography and List */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          
          <ScrollReveal>
            <p className="text-[#bf5c3e] font-semibold tracking-widest uppercase text-sm mb-4">
              Selected Works
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-serif mb-12 leading-tight">
              Conserving History <br /> & The Art.
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-8 border-t border-[#363636]/20 pt-8">
            {projects.map((project, index) => (
              // The delay increases slightly for each item, creating a cascading waterfall effect
              <ScrollReveal key={project.id} delay={0.2 + index * 0.1}>
                <div 
                  className="group cursor-pointer"
                  onMouseEnter={() => setActiveImage(project.image)}
                >
                  <h3 className="text-2xl md:text-3xl font-light text-[#363636]/70 group-hover:text-[#363636] group-hover:translate-x-4 transition-all duration-300 ease-out">
                    {project.title}
                  </h3>
                  <p className="text-[#7a9d82] text-sm tracking-wider uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.category}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Right Side: Image Display Window */}
        <ScrollReveal 
          delay={0.4} 
          className="w-full lg:w-1/2 aspect-[4/5] relative overflow-hidden shadow-xl"
        >
          {projects.map((project) => (
            <img
              key={project.id}
              src={project.image}
              alt={project.title}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                activeImage === project.image ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0"
              }`}
            />
          ))}
          {/* Subtle overlay to ensure the vibe remains cinematic, with pointer-events-none so it doesn't block hovers/clicks */}
          <div className="absolute inset-0 bg-[#f5f1e1]/10 mix-blend-overlay z-20 pointer-events-none"></div>
        </ScrollReveal>

      </div>
    </section>
  );
}