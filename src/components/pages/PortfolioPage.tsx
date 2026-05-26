"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const projects = [
  {
    title: "Enterprise ERP Platform",
    category: "Java",
    description: "End-to-end ERP implementation for a manufacturing enterprise with 500+ users.",
    tech: ["Java", "Spring Boot", "React", "PostgreSQL", "AWS"],
    challenge: "Fragmented legacy systems causing data inconsistency across departments.",
    solution: "Microservices-based ERP with real-time data sync and role-based dashboards.",
    impact: ["60% operational efficiency", "Real-time visibility", "Zero downtime migration"],
    color: "bg-blue-500",
  },
  {
    title: "Omnichannel Retail Platform",
    category: "React",
    description: "Unified retail platform connecting online store, POS, and inventory management.",
    tech: ["React", "Node.js", "MongoDB", "AWS", "Redis"],
    challenge: "Disconnected channels causing inventory issues and poor customer experience.",
    solution: "Real-time omnichannel platform with centralized inventory and analytics.",
    impact: ["35% sales increase", "99.9% uptime", "Real-time sync"],
    color: "bg-cyan-500",
  },
  {
    title: "AI-Powered ATS System",
    category: "AI",
    description: "Intelligent applicant tracking system with NLP-based resume screening.",
    tech: ["Python", "NLP", "React", "FastAPI", "PostgreSQL"],
    challenge: "Manual resume screening consuming 40+ hours per week per recruiter.",
    solution: "AI pipeline that parses, ranks, and shortlists candidates automatically.",
    impact: ["70% screening time saved", "99% parsing accuracy", "Bias-free ranking"],
    color: "bg-purple-500",
  },
  {
    title: "Healthcare Management System",
    category: "Java",
    description: "HIPAA-compliant patient management and appointment scheduling platform.",
    tech: ["Java", "Spring Boot", "Angular", "MySQL", "AWS"],
    challenge: "Paper-based patient records causing inefficiency and compliance risks.",
    solution: "Digital health records system with HIPAA compliance and audit trails.",
    impact: ["90% paperwork reduced", "HIPAA compliant", "Faster patient care"],
    color: "bg-green-500",
  },
  {
    title: "Cloud Migration Project",
    category: "Cloud",
    description: "Complete cloud migration of on-premise infrastructure to AWS for a fintech firm.",
    tech: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
    challenge: "Aging on-premise infrastructure with high maintenance costs and poor scalability.",
    solution: "Phased migration to AWS with auto-scaling, disaster recovery, and cost optimization.",
    impact: ["40% infrastructure cost savings", "99.99% SLA", "3x faster deployments"],
    color: "bg-orange-500",
  },
  {
    title: "HR Tech SaaS Platform",
    category: "React",
    description: "Multi-tenant HRMS covering recruitment, payroll, and performance management.",
    tech: ["React", "Node.js", "PostgreSQL", "Kafka", "Docker"],
    challenge: "SMBs lacking access to enterprise-grade HR tools due to cost barriers.",
    solution: "SaaS-based HRMS with modular pricing and enterprise-level features.",
    impact: ["500+ companies onboarded", "50% HR cost reduction", "4.8★ user rating"],
    color: "bg-indigo-500",
  },
];

const filters = ["All", "Java", "React", "Cloud", "AI"];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <span className="section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6 inline-block">
              Portfolio
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
              Case Studies &amp; Project Outcomes
            </h1>
            <p className="text-slate-300 text-lg max-w-xl leading-relaxed">
              Real challenges, real solutions. Explore how we&#39;ve driven measurable outcomes across industries.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <FadeUp>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeFilter === f
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                      : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <StaggerItem key={project.title}>
                <div className="card-enterprise overflow-hidden h-full flex flex-col">
                  {/* Header bar */}
                  <div className="h-1.5 bg-blue-600" />
                  <div className="p-7 flex flex-col flex-1">
                    <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-3">{project.category}</span>
                    <h3 className="font-bold text-[#0B1F3A] text-lg mb-2 leading-snug">{project.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
                    <div className="mb-5">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Business Impact</p>
                      <ul className="space-y-1.5">
                        {project.impact.map((imp) => (
                          <li key={imp} className="text-xs text-slate-600 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                            {imp}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-400 rounded-md text-xs">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>
                    <button className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold hover:gap-2.5 transition-all">
                      View Case Study <ExternalLink size={13} />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
