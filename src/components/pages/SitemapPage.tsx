"use client";

import Link from "next/link";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/AnimateIn";

const sitePages = [
  {
    category: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    category: "Services & Solutions",
    links: [
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Technologies", href: "/technologies" },
    ],
  },
  {
    category: "Company",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    category: "Legal & Info",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Website Sitemap
            </h1>
            <p className="text-slate-300 text-lg">
              Explore all pages and services on Shap Softech
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {sitePages.map((section) => (
              <FadeUp key={section.category}>
                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h2 className="text-xl font-bold text-[#0B1F3A] mb-6 pb-4 border-b border-slate-200">
                    {section.category}
                  </h2>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-all group"
                        >
                          <ArrowRight size={14} className="opacity-0 -ml-5 group-hover:opacity-100 transition-all" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Location & Contact */}
          <section className="mt-20">
            <FadeUp>
              <div className="border-t border-slate-200 pt-16">
                <h2 className="text-3xl font-bold text-[#0B1F3A] mb-8">Our Location</h2>
                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Shap Softech is a modern software development and IT consulting startup based in Delhi, India. We serve clients remotely across India and globally.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin size={20} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">Location</p>
                          <p className="text-slate-600">Delhi, India</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail size={20} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">Email</p>
                          <a href="mailto:support@shapsoftech.com" className="text-blue-600 hover:text-blue-700">
                            support@shapsoftech.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone size={20} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">Phone</p>
                          <a href="tel:+919625568909" className="text-blue-600 hover:text-blue-700">
                            +91 9625568909
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    {/* Google Maps Placeholder */}
                    <div className="w-full h-full min-h-96 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl border border-slate-200 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin size={48} className="text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-500 font-medium">Delhi, India</p>
                        <p className="text-slate-400 text-sm mt-2">Google Maps Embed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </section>

          {/* Service Areas */}
          <section className="mt-20">
            <FadeUp>
              <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">Service Areas</h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Operating as a remote-first company, we serve clients across:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["India", "North America", "Europe", "Southeast Asia", "Middle East", "Australia"].map((region) => (
                    <div key={region} className="flex items-center gap-2 text-slate-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      {region}
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </section>
        </div>
      </section>
    </div>
  );
}
