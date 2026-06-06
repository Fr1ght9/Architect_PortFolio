"use client";

import HeroSection from "./components/HeroSection";
import { useEffect } from "react";
import FeaturedProjects from "./components/FeaturedProjects";
import GatewayTransition from "./components/GatewayTransition";
import FloralTransition from "./components/FloralTransition";

export default function Home() {
  useEffect(() => {
    // Optional: GSAP scroll animations could be added here
    // For now, we rely on CSS transitions and Tailwind utilities
  }, []);

  return (
    <main className="w-full bg-[#f5f1e1]">

      <HeroSection />
      <GatewayTransition />
      <FeaturedProjects />
      <FloralTransition />
      
      {/* Footer */}
      <footer className="bg-[#2c2c2e] text-[#f5f1e1] py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div>
              <h4 className="font-bold text-lg mb-4">Anuradha Naik Associates</h4>
              <p className="text-sm text-[#f5f1e1]/80 leading-relaxed">
                Pioneering heritage conservation and sustainable design through material intelligence and integrated design principles.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-lg mb-4">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-[#bf5c3e] transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#bf5c3e] transition-colors">
                    Research
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#bf5c3e] transition-colors">
                    About
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="mailto:info@anakassociates.com" className="hover:text-[#bf5c3e] transition-colors">
                    Email
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#bf5c3e] transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#bf5c3e] transition-colors">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#f5f1e1]/20 pt-8 text-center text-sm text-[#f5f1e1]/60">
            <p>
              © 2024 Anuradha Naik Associates. Heritage Conservation & Sustainable Design.
            </p>
            <p className="mt-2 text-xs">
              Built with Next.js, React Three Fiber, and a commitment to traditional materials.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
