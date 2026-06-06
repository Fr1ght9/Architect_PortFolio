"use client";

import { useState } from "react";

interface Material {
  id: string;
  name: string;
  hindi?: string;
  description: string;
  benefits: string[];
  icon: string;
  color: string;
  historicalUse: string;
}

const materials: Material[] = [
  {
    id: "lime",
    name: "Lime",
    hindi: "चूना (Chuna)",
    description: "Traditional binding agent with breathable, antimicrobial properties.",
    benefits: [
      "Natural carbonation process",
      "pH-adjusting environment",
      "Fire-resistant",
      "Humidity regulation",
    ],
    icon: "🏛️",
    color: "#e8d5c4",
    historicalUse: "Used in Mughal architecture for structural integrity and durability.",
  },
  {
    id: "jaggery",
    name: "Jaggery",
    hindi: "गुड़ (Gur)",
    description: "Natural sweetener that enhances mortar strength and binding capacity.",
    benefits: [
      "Increases tensile strength",
      "Improves water resistance",
      "Organic binding agent",
      "Sustainable raw material",
    ],
    icon: "🍯",
    color: "#c9956a",
    historicalUse: "Historical additive in Indian mortars for enhanced durability.",
  },
  {
    id: "karakayya",
    name: "Karakayya",
    hindi: "करकाया",
    description: "Plant-based additive that improves mortar plasticity and workability.",
    benefits: [
      "Enhanced plasticity",
      "Better workability",
      "Natural stabilizer",
      "Reduces dust",
    ],
    icon: "🌿",
    color: "#7a9d82",
    historicalUse: "Traditional additive in earth-based mortars across India.",
  },
  {
    id: "aloevera",
    name: "Aloe Vera",
    hindi: "घृत कुमारी (Ghrit Kumari)",
    description: "Herbal essence that provides antimicrobial and waterproofing properties.",
    benefits: [
      "Antimicrobial protection",
      "Natural waterproofing",
      "Climate regulation",
      "Health-promoting properties",
    ],
    icon: "🌱",
    color: "#a8d5ba",
    historicalUse: "Used in Ayurvedic architecture for healing and protection.",
  },
];

export default function MaterialExplorer() {
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(materials[0]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Defer heavy operations until after initial render
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <section className="material-explorer py-16 md:py-24 bg-[#f5f1e1]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-[#363636]/20 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-[#363636]/20 rounded w-1/2 mx-auto mb-8"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 bg-[#363636]/10 rounded-lg"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="material-explorer py-16 md:py-24 bg-[#f5f1e1]">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#7a9d82] font-semibold text-sm md:text-base tracking-widest uppercase mb-4">
            Material Intelligence
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#363636] mb-6">
            Organic Additives Explored
          </h2>
          <p className="text-lg text-[#363636]/80 max-w-2xl mx-auto">
            Understanding traditional materials and their scientific benefits for sustainable architecture.
          </p>
        </div>

        {/* Materials Grid & Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Material Cards - Left/Top */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {materials.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setSelectedMaterial(material)}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    selectedMaterial.id === material.id
                      ? "border-[#bf5c3e] bg-[#bf5c3e]/10 shadow-lg"
                      : "border-[#363636]/20 bg-white hover:border-[#7a9d82]"
                  }`}
                >
                  <div className="text-5xl mb-3">{material.icon}</div>
                  <h3 className="text-xl font-bold text-[#363636] mb-1">
                    {material.name}
                  </h3>
                  {material.hindi && (
                    <p className="text-sm text-[#363636]/60 mb-3">{material.hindi}</p>
                  )}
                  <p className="text-sm text-[#363636]/70 line-clamp-2">
                    {material.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Material Detail Card - Right/Bottom */}
          <div className="lg:col-span-1">
            <div 
              className="sticky top-8 p-8 rounded-lg border-2 border-[#bf5c3e] bg-white shadow-xl"
              style={{ borderLeftColor: selectedMaterial.color, borderLeftWidth: "8px" }}
            >
              <div className="text-6xl mb-4">{selectedMaterial.icon}</div>
              
              <h3 className="text-2xl font-bold text-[#363636] mb-2">
                {selectedMaterial.name}
              </h3>
              {selectedMaterial.hindi && (
                <p className="text-sm text-[#7a9d82] font-semibold mb-4">
                  {selectedMaterial.hindi}
                </p>
              )}

              <p className="text-[#363636]/80 mb-6 leading-relaxed">
                {selectedMaterial.description}
              </p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-[#363636] uppercase mb-3 tracking-wide">
                  Key Benefits
                </p>
                <ul className="space-y-2">
                  {selectedMaterial.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#363636]/80">
                      <span className="text-[#7a9d82] font-bold mt-1">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#363636]/10">
                <p className="text-xs text-[#363636]/60 mb-2 uppercase font-semibold">
                  Historical Context
                </p>
                <p className="text-sm text-[#363636]/75 italic">
                  "{selectedMaterial.historicalUse}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
