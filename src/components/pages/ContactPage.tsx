"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { FadeUp } from "@/components/AnimateIn";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", company: "", service: "", budget: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <span className="inline-block px-4 py-1.5 section-label border-blue-700 bg-blue-900/40 text-blue-300 mb-6">
              Contact Us
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Let&#39;s Build Something Great Together
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Tell us about your project and our team will get back to you within 24 hours with a tailored proposal.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeUp>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">Get in Touch</h2>
                <div className="space-y-5 mb-8">
                  {[
                    { icon: Mail, label: "Email", value: "support@shapsoftech.com", href: "mailto:support@shapsoftech.com" },
                    { icon: Phone, label: "Phone", value: "+91 9625568909", href: "tel:+919625568909" },
                    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: "https://wa.me/919625568909" },
                    { icon: MapPin, label: "Office", value: "Pune, Maharashtra, India", href: "#" },
                    { icon: Clock, label: "Business Hours", value: "Mon–Fri, 9 AM – 6 PM IST", href: "#" },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-blue-50 hover:border-blue-100 border border-transparent transition-all group"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                        <Icon size={18} className="text-blue-600 group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium">{label}</p>
                        <p className="text-sm font-semibold text-[#0B1F3A]">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* ATS CTA */}
                <div className="p-5 border border-slate-200 bg-slate-50 rounded-xl">
                  <span className="section-label mb-3 inline-block">Featured Tool</span>
                  <h4 className="font-bold text-[#0B1F3A] mb-1 text-sm">ATS Resume Creator</h4>
                  <p className="text-slate-500 text-xs mb-3 leading-relaxed">Build ATS-friendly resumes that pass automated screening and land more interviews.</p>
                  <a
                    href="https://hiringeasy.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Try Free at hiringeasy.co.in <ArrowRight size={13} />
                  </a>
                </div>
              </FadeUp>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <FadeUp delay={0.1}>
                {submitted ? (
                  <div className="text-center p-16 bg-slate-50 rounded-2xl border border-green-100">
                    <CheckCircle2 size={52} className="text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">Message Sent!</h3>
                    <p className="text-slate-500">Our team will respond within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Full Name *</label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Email Address *</label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Company Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        placeholder="Your company"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Service Needed</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                        >
                          <option value="">Select service</option>
                          <option>Custom Software Development</option>
                          <option>Web Application</option>
                          <option>Mobile App</option>
                          <option>Cloud Solutions</option>
                          <option>AI & Automation</option>
                          <option>DevOps</option>
                          <option>IT Consulting</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Budget Range</label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                        >
                          <option value="">Select budget</option>
                          <option>Under $10K</option>
                          <option>$10K – $50K</option>
                          <option>$50K – $200K</option>
                          <option>$200K+</option>
                          <option>Let&#39;s Discuss</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0B1F3A] mb-1.5">Project Details *</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                        placeholder="Describe your project, goals, timeline, and any specific requirements..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all text-base"
                    >
                      Send Message — We&#39;ll Reply Within 24 Hours
                    </button>
                  </form>
                )}
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-slate-50">
        <div className="h-64 bg-[#e8eef6] flex items-center justify-center">
          <div className="text-center text-slate-400">
            <MapPin size={32} className="mx-auto mb-2 text-blue-400" />
            <p className="font-medium">Pune, Maharashtra, India</p>
            <p className="text-sm">Google Maps Embed — Replace with your actual embed</p>
          </div>
        </div>
      </section>
    </div>
  );
}
