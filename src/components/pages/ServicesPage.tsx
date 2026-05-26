"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  Code2, Globe, Smartphone, Server, Cloud, Settings, Brain,
  Palette, Layers, Plug, Network, Headphones
} from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "End-to-end development of enterprise-grade applications tailored to your unique business requirements.",
    features: ["Requirement Analysis", "System Architecture", "Agile Development", "Quality Assurance"],
    color: "from-blue-500 to-blue-700",
  },
  {
    icon: Globe,
    title: "Web Application Development",
    desc: "High-performance, scalable web applications using modern frameworks like React, Next.js, and Angular.",
    features: ["SPA & PWA", "API Integration", "Performance Optimization", "SEO Ready"],
    color: "from-cyan-500 to-cyan-700",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications for iOS and Android with exceptional user experiences.",
    features: ["React Native", "Flutter", "Native iOS/Android", "App Store Optimization"],
    color: "from-indigo-500 to-indigo-700",
  },
  {
    icon: Server,
    title: "Java Full Stack Development",
    desc: "Expert Java development with Spring Boot, Hibernate, and microservices for enterprise backends.",
    features: ["Spring Boot", "Microservices", "REST APIs", "Database Design"],
    color: "from-orange-500 to-orange-700",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    desc: "AWS-powered cloud infrastructure, migration strategies, and cloud-native application development.",
    features: ["AWS Architecture", "Cloud Migration", "Cost Optimization", "Auto Scaling"],
    color: "from-sky-500 to-sky-700",
  },
  {
    icon: Settings,
    title: "DevOps & CI/CD",
    desc: "Automated deployment pipelines, containerization, and infrastructure as code for faster delivery.",
    features: ["Docker & Kubernetes", "Jenkins/GitHub Actions", "Terraform", "Monitoring"],
    color: "from-green-500 to-green-700",
  },
  {
    icon: Brain,
    title: "AI & Automation",
    desc: "Intelligent automation solutions powered by machine learning, NLP, and AI integration.",
    features: ["ML Pipelines", "NLP Solutions", "Process Automation", "Predictive Analytics"],
    color: "from-purple-500 to-purple-700",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centered design that blends aesthetics with usability for products users love.",
    features: ["Research & Wireframing", "Prototyping", "Design Systems", "Accessibility"],
    color: "from-pink-500 to-pink-700",
  },
  {
    icon: Layers,
    title: "Enterprise Integration",
    desc: "Seamless integration of enterprise systems, third-party services, and legacy modernization.",
    features: ["ERP/CRM Integration", "Legacy Modernization", "Data Migration", "ESB/Middleware"],
    color: "from-teal-500 to-teal-700",
  },
  {
    icon: Plug,
    title: "API Development",
    desc: "RESTful and GraphQL API design, development, and documentation for modern applications.",
    features: ["RESTful APIs", "GraphQL", "API Gateway", "OAuth/JWT Security"],
    color: "from-blue-600 to-blue-800",
  },
  {
    icon: Network,
    title: "Microservices Architecture",
    desc: "Domain-driven microservices design for scalable, resilient, and maintainable systems.",
    features: ["Domain-Driven Design", "Service Mesh", "Event-Driven", "Circuit Breaker"],
    color: "from-violet-500 to-violet-700",
  },
  {
    icon: Headphones,
    title: "IT Consulting",
    desc: "Strategic technology consulting to align your IT investments with business objectives.",
    features: ["Tech Strategy", "Architecture Review", "Digital Roadmap", "Cost Optimization"],
    color: "from-slate-600 to-slate-800",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <span className="section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6 inline-block">
              Services
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
              Comprehensive Technology Services
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mb-8 leading-relaxed">
              From custom software to cloud infrastructure and AI automation — we deliver end-to-end technology solutions built for scale and enterprise reliability.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
            >
              Discuss Your Project <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <div className="group card-enterprise p-7 h-full flex flex-col">
                  <div className="icon-box mb-5">
                    <service.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1F3A] mb-3 leading-snug">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{service.desc}</p>
                  <ul className="space-y-2 mb-5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-slate-600 text-sm">
                        <div className="w-1 h-1 bg-blue-500 rounded-full shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold group-hover:gap-2.5 transition-all mt-auto"
                  >
                    Get Started <ChevronRight size={14} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B1F3A] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              Ready to Start Your Project?
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-xl">
              Tell us about your requirements and we&#39;ll craft the right technology solution for your business goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
            >
              Book a Consultation <ArrowRight size={17} />
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
