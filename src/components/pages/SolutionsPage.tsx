"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Building2, RefreshCw, ShoppingBag, Users, FileText, Cog, BarChart } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const solutions = [
  {
    icon: Building2,
    title: "Enterprise Solutions",
    problem: "Fragmented systems and manual processes limit enterprise scalability and agility.",
    solution: "End-to-end enterprise application development with ERP, CRM, and workflow automation.",
    benefits: ["45% operational efficiency gain", "Real-time data visibility", "Seamless system integration", "Scalable architecture"],
    stack: ["Java Spring Boot", "React", "PostgreSQL", "AWS"],
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: RefreshCw,
    title: "Digital Transformation",
    problem: "Legacy systems are creating technical debt and blocking innovation initiatives.",
    solution: "Phased digital transformation roadmap from legacy modernization to cloud-native architecture.",
    benefits: ["60% faster time-to-market", "Reduced infrastructure cost", "Modern developer experience", "Competitive advantage"],
    stack: ["Microservices", "Docker", "Kubernetes", "CI/CD"],
    color: "from-cyan-500 to-cyan-700",
  },
  {
    icon: ShoppingBag,
    title: "Retail Solutions",
    problem: "Disconnected retail channels leading to poor customer experience and inventory issues.",
    solution: "Unified omnichannel retail platform with real-time inventory, POS, and analytics.",
    benefits: ["35% increase in sales", "Real-time inventory sync", "Omnichannel experience", "Advanced analytics"],
    stack: ["React Native", "Node.js", "MongoDB", "AWS"],
    color: "from-orange-500 to-orange-700",
  },
  {
    icon: Users,
    title: "HR Tech Solutions",
    problem: "Manual HR processes leading to inefficiency, high recruitment costs, and poor employee experience.",
    solution: "Comprehensive HRMS platform covering recruitment, onboarding, payroll, and performance management.",
    benefits: ["50% recruitment cost reduction", "Automated onboarding", "Employee self-service", "Payroll automation"],
    stack: ["React", "Spring Boot", "PostgreSQL", "Kafka"],
    color: "from-green-500 to-green-700",
  },
  {
    icon: FileText,
    title: "ATS Solutions",
    problem: "Companies struggle to process high volumes of resumes efficiently and identify top candidates.",
    solution: "AI-powered Applicant Tracking System with resume parsing, ranking, and interview scheduling.",
    benefits: ["70% faster screening", "99% parsing accuracy", "Bias-free ranking", "Seamless integrations"],
    stack: ["Python", "NLP", "React", "PostgreSQL"],
    color: "from-purple-500 to-purple-700",
  },
  {
    icon: Cog,
    title: "Automation Platforms",
    problem: "Repetitive manual workflows are consuming valuable resources and introducing human errors.",
    solution: "Intelligent process automation with RPA, workflow engines, and AI decision making.",
    benefits: ["80% manual work eliminated", "24/7 process execution", "Error rate near zero", "Full audit trails"],
    stack: ["Python", "Apache Airflow", "RPA tools", "AWS Lambda"],
    color: "from-indigo-500 to-indigo-700",
  },
  {
    icon: BarChart,
    title: "CRM / ERP Integrations",
    problem: "Silos between CRM, ERP, and operational systems causing data inconsistency and poor visibility.",
    solution: "Seamless bidirectional integration with Salesforce, SAP, Oracle, and custom enterprise systems.",
    benefits: ["Single source of truth", "Real-time data sync", "Custom dashboards", "Automated reporting"],
    stack: ["MuleSoft", "REST APIs", "Kafka", "Java"],
    color: "from-teal-500 to-teal-700",
  },
];

export default function SolutionsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6">
              Our Solutions
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Industry-Specific Digital Solutions
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Purpose-built solutions that solve real business problems across enterprise, retail, HR, and beyond.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {solutions.map((sol, i) => (
              <FadeUp key={sol.title} delay={i * 0.05}>
                <div className="grid lg:grid-cols-2 gap-8 p-8 rounded-2xl border border-slate-100 hover:border-blue-100 bg-white card-hover">
                  <div>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sol.color} flex items-center justify-center mb-5 shadow-lg`}>
                      <sol.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B1F3A] mb-4">{sol.title}</h3>
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-red-500 uppercase mb-1">The Challenge</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{sol.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-blue-600 uppercase mb-1">Our Approach</p>
                      <p className="text-slate-600 text-sm leading-relaxed">{sol.solution}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-green-600 uppercase mb-3">Business Benefits</p>
                    <ul className="space-y-2 mb-6">
                      {sol.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-slate-700 text-sm">
                          <CheckCircle2 size={15} className="text-green-500 shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Tech Stack</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {sol.stack.map((s) => (
                        <span key={s} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold rounded-lg hover:-translate-y-0.5 transition-all shadow-md"
                    >
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
