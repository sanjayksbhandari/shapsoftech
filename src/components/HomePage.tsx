"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Zap, CheckCircle2, Star, Code2, Cloud, Brain, Smartphone,
  Shield, Globe, ChevronRight, BarChart3, Layers, Lock, Users
} from "lucide-react";
import StatsSection from "@/components/StatsSection";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Scalable enterprise applications engineered to your exact business specifications with maintainable, future-proof architecture.",
    tag: "Engineering",
  },
  {
    icon: Globe,
    title: "Web Application Development",
    desc: "High-performance web platforms built with modern frameworks and optimized for reliability, security, and scale.",
    tag: "Full Stack",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications with polished UX and seamless backend integration.",
    tag: "iOS & Android",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    desc: "AWS-powered architecture design, cloud migration, cost optimization, and managed infrastructure at enterprise scale.",
    tag: "AWS · Azure · GCP",
  },
  {
    icon: Brain,
    title: "AI & Intelligent Automation",
    desc: "Data-driven automation, machine learning pipelines, and AI integration to reduce operational overhead and surface insights.",
    tag: "AI · ML · RPA",
  },
  {
    icon: Shield,
    title: "DevOps & Platform Engineering",
    desc: "CI/CD pipelines, containerization, observability, and release automation that accelerate delivery without sacrificing quality.",
    tag: "DevOps · SRE",
  },
];

const capabilities = [
  { icon: Layers, label: "Microservices Architecture" },
  { icon: Lock, label: "Enterprise Security" },
  { icon: BarChart3, label: "Scalability Engineering" },
  { icon: Users, label: "Agile Delivery Teams" },
];

const testimonials = [
  {
    name: "Priya Verma",
    role: "Founder",
    company: "NexaByte Systems",
    text: "Shap Softech took our MVP from concept to production in 3 months. Their team was responsive, collaborative, and delivered exactly what we needed without unnecessary complexity.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "CTO",
    company: "CloudSprint Labs",
    text: "Working with Shap Softech felt like extending our team. They understood our tech stack preferences and delivered clean, maintainable code that we could easily build upon.",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    role: "Product Lead",
    company: "PixelForge Technologies",
    text: "Great experience from start to finish. The team was transparent about timelines, proactive in problem-solving, and genuinely cared about shipping quality software.",
    rating: 5,
  },
];

const process = [
  { step: "01", title: "Discovery & Analysis", desc: "Deep dive into requirements, architecture landscape, and business objectives to establish clear scope." },
  { step: "02", title: "Solution Architecture", desc: "Design scalable, future-proof technical architecture with documented decisions and technology trade-offs." },
  { step: "03", title: "Agile Delivery", desc: "Iterative sprints with transparent progress, regular demos, and continuous stakeholder alignment." },
  { step: "04", title: "Quality Assurance", desc: "Automated testing, security audits, performance benchmarking, and code review gates at every stage." },
  { step: "05", title: "Go-Live & Support", desc: "Seamless production deployment with hypercare period, monitoring, and long-term maintenance options." },
];

const trustedBy = [
  "Startups", "Tech Companies", "FinTech",
  "E-Commerce", "SaaS Platforms", "Digital Agencies",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0B1F3A] min-h-[90vh] flex items-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8"
            >
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              Enterprise IT Services &amp; Digital Transformation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.12] mb-5 tracking-tight"
            >
              Helping Businesses
              <br />
              <span style={{ background: "linear-gradient(135deg, #93C5FD 0%, #3B82F6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Transform Ideas Into
              </span><br />
              Scalable Technology
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-300 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl"
            >
              Shap Softech is a modern software development and IT consulting startup. We help startups and growing businesses build scalable digital products, reliable web and mobile applications, and modern technology solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link
                href="/contact"
                className="flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 text-base"
              >
                Book a Consultation
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 px-7 py-3.5 border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold rounded-lg transition-all duration-200 text-base"
              >
                Explore Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap items-center gap-6"
            >
              {["ISO 27001 Compliant", "GDPR Ready", "AWS Partner"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-slate-400 text-sm">
                  <CheckCircle2 size={14} className="text-blue-400" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <StatsSection />

      {/* TRUSTED BY */}
      <section className="py-12 border-y border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6">
              Serving Clients Across Industries
            </p>
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
              {trustedBy.map((name) => (
                <span key={name} className="text-slate-500 text-sm font-medium">{name}</span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-16">
            <span className="section-label">Services</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5 mb-4 max-w-2xl leading-tight">
              End-to-End Technology Delivery
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
              We operate as a strategic technology partner — providing embedded expertise across the full software delivery lifecycle.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <div className="group card-enterprise p-7 h-full flex flex-col">
                  <div className="icon-box mb-5">
                    <service.icon size={21} />
                  </div>
                  <span className="text-xs font-semibold text-blue-500 uppercase tracking-wide mb-2">{service.tag}</span>
                  <h3 className="font-bold text-[#0B1F3A] text-lg mb-3 leading-snug">{service.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed flex-1">{service.desc}</p>
                  <Link
                    href="/services"
                    className="flex items-center gap-1.5 text-blue-600 text-sm font-semibold mt-5 group-hover:gap-2.5 transition-all duration-200"
                  >
                    Learn More <ChevronRight size={14} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp className="mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-semibold rounded-lg transition-all duration-200 text-sm"
            >
              View Full Service Catalogue <ArrowRight size={15} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* CAPABILITIES STRIP */}
      <section className="py-14 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((cap) => (
              <FadeUp key={cap.label}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-900/60 border border-blue-800 rounded-lg flex items-center justify-center shrink-0">
                    <cap.icon size={18} className="text-blue-400" />
                  </div>
                  <span className="text-slate-200 font-medium text-sm">{cap.label}</span>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ATS PROMO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="border border-slate-200 rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-slate-50">
              <div className="max-w-xl">
                <span className="section-label mb-6 inline-block">Featured Product</span>
                <h2 className="text-2xl lg:text-3xl font-bold text-[#0B1F3A] mb-3 leading-snug">
                  Build ATS-Friendly Resumes That Get Shortlisted
                </h2>
                <p className="text-slate-500 leading-relaxed text-sm">
                  Created by our team: an AI-powered tool that helps professionals craft resumes that pass Applicant Tracking Systems. Free to try.
                </p>
              </div>
              <div className="shrink-0 text-center">
                <a
                  href="https://hiringeasy.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 whitespace-nowrap"
                >
                  <Zap size={16} />
                  Try ATS Resume Creator
                  <ArrowRight size={15} />
                </a>
                <p className="text-xs text-slate-400 mt-2">Free to try · No sign-up required</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#F8FAFC] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-16">
            <span className="section-label">Methodology</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5 mb-4 leading-tight">
              How We Deliver
            </h2>
            <p className="text-slate-500 text-lg max-w-xl leading-relaxed">
              A structured, transparent engagement model built for enterprise accountability and on-time delivery.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {process.map((item, i) => (
              <FadeUp key={item.step} delay={i * 0.08}>
                <div className="card-enterprise p-6 h-full">
                  <div className="text-3xl font-bold text-blue-100 mb-4 leading-none">{item.step}</div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2 text-sm">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-16">
            <span className="section-label">Client Voices</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5 mb-4 leading-tight">
              Trusted by Engineering Leaders
            </h2>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <StaggerItem key={t.name}>
                <div className="card-enterprise p-7 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div className="border-t border-slate-100 pt-4">
                    <p className="font-bold text-[#0B1F3A] text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{t.role}, {t.company}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B1F3A] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-2xl">
              <span className="inline-block border border-blue-700 bg-blue-900/40 text-blue-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                Ready to Build?
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
                Let&apos;s Architect Your<br />Next Platform Together
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Whether you need a product built from scratch or a legacy system modernized — we bring the architecture, teams, and delivery discipline to make it happen on time.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200"
                >
                  Book a Consultation
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="https://hiringeasy.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-7 py-3.5 border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold rounded-lg transition-all duration-200"
                >
                  <Zap size={16} />
                  Try ATS Resume Creator
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
