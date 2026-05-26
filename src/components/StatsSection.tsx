"use client";

import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";
import { Code2, Zap, Shield, Users } from "lucide-react";

const capabilities = [
  { icon: Code2, title: "Modern Tech Stack", desc: "Built with React, Next.js, Java Spring Boot, AWS, and latest technologies." },
  { icon: Zap, title: "Scalable Architecture", desc: "Cloud-ready solutions designed to grow with your business needs." },
  { icon: Shield, title: "Security Focused", desc: "Industry-standard security practices and data protection measures." },
  { icon: Users, title: "Agile Development", desc: "Flexible, responsive development approach with continuous client collaboration." },
];

export default function StatsSection() {
  return (
    <section className="bg-white border-b border-slate-100 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap) => (
            <StaggerItem key={cap.title}>
              <div className="p-6 rounded-xl border border-slate-100 bg-white card-enterprise text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <cap.icon size={24} className="text-blue-600" />
                </div>
                <h3 className="font-bold text-[#0B1F3A] mb-2 text-sm">{cap.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{cap.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
