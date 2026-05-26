"use client";

import { Target, Eye, CheckCircle2, Award, Lightbulb, Shield, Users, TrendingUp } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const values = [
  { icon: Shield, title: "Integrity", desc: "We build trust through transparency, honesty, and ethical practices in every engagement." },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest technical and professional standards in everything we do." },
  { icon: Lightbulb, title: "Innovation", desc: "We embrace new technologies and approaches to solve complex business challenges." },
  { icon: Users, title: "Collaboration", desc: "We work as true partners, deeply embedded in your team and aligned with your goals." },
  { icon: TrendingUp, title: "Growth Mindset", desc: "We continuously learn, adapt, and improve to stay at the forefront of technology." },
  { icon: Target, title: "Client Focus", desc: "Client success is our success. Every decision is made with your business outcomes in mind." },
];

const milestones = [
  { year: "2026", event: "Company Founded", desc: "Started with a passionate team focused on modern software solutions." },
  { year: "2026", event: "Early Clients", desc: "Launched with focus on startups and growing businesses." },
  { year: "2026", event: "Modern Tech Stack", desc: "Built expertise in React, Next.js, Java Spring Boot, and AWS." },
];

const methodology = [
  { step: 1, name: "Agile / Scrum", desc: "2-week sprints with continuous delivery and client reviews." },
  { step: 2, name: "DevSecOps", desc: "Security integrated from day one across all development pipelines." },
  { step: 3, name: "Test-Driven Development", desc: "Quality-first approach with comprehensive automated test suites." },
  { step: 4, name: "Domain-Driven Design", desc: "Business-aligned architecture that evolves with your domain." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <span className="section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6 inline-block">
                About Us
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
                Modern Software Solutions for Growing Businesses
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed">
                Shap Softech is a modern software development and IT consulting startup founded in 2026. We focus on building scalable digital products and reliable technology solutions for startups, businesses, and growing organizations.
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Founded", value: "2026" },
                  { label: "Focus", value: "Startups" },
                  { label: "Tech Stack", value: "Modern" },
                  { label: "Agile", value: "Always" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
                    <div className="text-slate-400 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <FadeUp>
              <div className="p-8 rounded-2xl bg-blue-600 text-white">
                <Target size={32} className="mb-4 text-cyan-300" />
                <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                <p className="text-blue-100 leading-relaxed">
                  To help businesses grow digitally through scalable, reliable, and modern technology solutions tailored to their goals.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="p-8 rounded-2xl bg-[#0B1F3A] text-white">
                <Eye size={32} className="mb-4 text-cyan-300" />
                <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
                <p className="text-blue-200 leading-relaxed">
                  To become a trusted technology partner known for delivering practical, scalable, and user-focused digital solutions that help businesses thrive.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Our Core Values</h2>
            <p className="text-slate-500">The principles that guide every decision we make.</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="p-6 bg-white rounded-2xl border border-slate-100 card-hover">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                    <v.icon size={22} className="text-blue-600" />
                  </div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2">{v.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Our Journey</h2>
            <p className="text-slate-500">Key milestones in our growth story.</p>
          </FadeUp>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-0.5 bg-blue-100" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <FadeUp key={`${m.year}-${m.event}`} delay={i * 0.1}>
                  <div className={`flex gap-8 items-center ${i % 2 === 0 ? "" : "flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                      <span className="text-blue-600 font-bold text-lg">{m.year}</span>
                      <h4 className="font-bold text-[#0B1F3A]">{m.event}</h4>
                      <p className="text-slate-500 text-sm">{m.desc}</p>
                    </div>
                    <div className="relative z-10 w-4 h-4 bg-blue-600 rounded-full shrink-0 ring-4 ring-blue-100" />
                    <div className="flex-1" />
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Development Methodology</h2>
            <p className="text-slate-500">How we build software that lasts.</p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodology.map((m, i) => (
              <FadeUp key={m.name} delay={i * 0.1}>
                <div className="p-6 bg-white rounded-2xl border border-slate-100 card-hover text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold shadow-lg">
                    {m.step}
                  </div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2 text-sm">{m.name}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{m.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <h2 className="text-3xl font-bold text-[#0B1F3A] mb-6">Why Choose Shap Softech?</h2>
              <div className="space-y-4">
                {[
                  "8+ years of enterprise software development experience",
                  "Dedicated team model — your team, your culture",
                  "Transparent communication and Agile delivery",
                  "End-to-end ownership from design to deployment",
                  "24/7 support and proactive monitoring",
                  "Strong focus on security and compliance",
                  "95% client retention rate",
                  "No-surprise fixed-cost or T&M engagement models",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="text-slate-600">{point}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="bg-gradient-to-br from-[#0B1F3A] to-[#1D4ED8] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-6">Leadership Message</h3>
                <p className="text-blue-100 leading-relaxed mb-6 italic">
                  &ldquo;At Shap Softech, we believe technology is the great equalizer. We are committed to putting enterprise-grade technology in the hands of businesses of all sizes — built with precision, delivered with care, and measured by your success.&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div>
                    <p className="font-bold">Founder & CEO</p>
                    <p className="text-blue-300 text-sm">Shap Softech</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
