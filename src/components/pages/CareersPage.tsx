"use client";

import { useState } from "react";
import { ArrowRight, Briefcase, MapPin, Clock, CheckCircle2, Heart, Coffee, TrendingUp, Users, Zap, GraduationCap } from "lucide-react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/AnimateIn";

const openings = [
  { title: "Senior Java Developer", dept: "Engineering", location: "New Delhi / Remote", type: "Full-time", exp: "4-6 years", status: "Expired" },
  { title: "React Frontend Developer", dept: "Engineering", location: "New Delhi / Remote", type: "Full-time", exp: "2-4 years", status: "Expired" },
  { title: "DevOps Engineer", dept: "Infrastructure", location: "New Delhi / Remote", type: "Full-time", exp: "3-5 years", status: "Expired" },
  { title: "UI/UX Designer", dept: "Design", location: "New Delhi", type: "Full-time", exp: "2-4 years", status: "Expired" },
  { title: "Business Analyst", dept: "Consulting", location: "New Delhi / Remote", type: "Full-time", exp: "3-5 years", status: "Expired" },
  { title: "Java Intern", dept: "Engineering", location: "New Delhi", type: "Internship", exp: "0-1 years", status: "Expired" },
];

const benefits = [
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health insurance for you and your family." },
  { icon: Coffee, title: "Flexible Work", desc: "Hybrid and remote-first culture with flexible hours." },
  { icon: TrendingUp, title: "Career Growth", desc: "Clear advancement paths with mentorship and training." },
  { icon: GraduationCap, title: "Learning Budget", desc: "$1,200/year for courses, certifications, and conferences." },
  { icon: Zap, title: "Latest Tech", desc: "Work with cutting-edge technologies and modern tooling." },
  { icon: Users, title: "Great Team", desc: "Collaborative, inclusive culture with brilliant colleagues." },
];

const hiringProcess = [
  { step: "01", title: "Apply Online", desc: "Submit your resume and portfolio through our careers form." },
  { step: "02", title: "Initial Screening", desc: "30-minute call with our HR team to discuss your background." },
  { step: "03", title: "Technical Assessment", desc: "Role-specific technical evaluation (take-home or live coding)." },
  { step: "04", title: "Panel Interview", desc: "Meet the team and discuss your experience and approach." },
  { step: "05", title: "Offer & Onboarding", desc: "Receive your offer and get started on a smooth onboarding journey." },
];

export default function CareersPage() {
  const [formData, setFormData] = useState({ name: "", email: "", role: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6">
              Careers
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Build Your Career at Shap Softech
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Join a team of passionate engineers solving real-world enterprise challenges with modern technology.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Why Work With Us?</h2>
            <p className="text-slate-500">We invest in our people as much as in our technology.</p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <StaggerItem key={b.title}>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 card-hover">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                    <b.icon size={22} className="text-blue-600" />
                  </div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2">{b.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Open Positions */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Positions (Currently Closed)</h2>
            <p className="text-slate-500">All listed roles are currently expired. Please check back later for new openings.</p>
          </FadeUp>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <FadeUp key={job.title} delay={i * 0.05}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-slate-100 hover:border-blue-200 card-hover">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                      <Briefcase size={18} className="text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0B1F3A]">{job.title}</h4>
                      <div className="flex flex-wrap gap-3 mt-1.5 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{job.type}</span>
                        <span className="flex items-center gap-1">Exp: {job.exp}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                      {job.dept}
                    </span>
                    <button
                      disabled
                      className="flex items-center gap-1.5 px-4 py-2 bg-slate-200 text-slate-500 text-sm font-semibold rounded-lg cursor-not-allowed"
                    >
                      {job.status}
                    </button>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Our Hiring Process</h2>
            <p className="text-slate-500">Simple, transparent, and candidate-friendly.</p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {hiringProcess.map((step, i) => (
              <FadeUp key={step.step} delay={i * 0.1}>
                <div className="text-center p-6 bg-slate-50 rounded-2xl">
                  <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center mx-auto mb-4 text-white font-bold shadow-lg">
                    {step.step}
                  </div>
                  <h4 className="font-bold text-[#0B1F3A] mb-2 text-sm">{step.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="bg-slate-50 py-20" id="apply">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Apply Now</h2>
            <p className="text-slate-500">Send us your details and we&#39;ll get back to you within 48 hours.</p>
          </FadeUp>
          {submitted ? (
            <FadeUp>
              <div className="text-center p-12 bg-white rounded-2xl border border-green-100">
                <CheckCircle2 size={48} className="text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">Application Submitted!</h3>
                <p className="text-slate-500">We&#39;ll review your application and reach out within 48 hours.</p>
              </div>
            </FadeUp>
          ) : (
            <FadeUp>
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 p-8 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Position Applying For *</label>
                  <select
                    required
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Select a position</option>
                    {openings.map((o) => (
                      <option key={o.title} value={o.title}>{o.title} (Expired)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Cover Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    placeholder="Why do you want to join Shap Softech?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
                >
                  Submit Application
                </button>
              </form>
            </FadeUp>
          )}
        </div>
      </section>
    </div>
  );
}
