"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import { FadeUp } from "@/components/AnimateIn";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-slate-300 text-lg">
              Last updated: May 2026
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-sm max-w-none text-slate-700 space-y-8">
            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">1. Introduction</h2>
                <p className="text-slate-600 leading-relaxed">
                  Shap Softech ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website{" "}
                  <a href="https://shapsoftech.com" className="text-blue-600 hover:text-blue-700">
                    shapsoftech.com
                  </a>{" "}
                  and use our services.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">2. Information We Collect</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">2.1 Contact Form Data</h3>
                    <p className="text-slate-600 leading-relaxed">
                      When you submit a contact form on our website, we collect your name, email address, company name, phone number, project details, and any messages you provide. This information is used to respond to your inquiries and provide you with services information.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">2.2 Communication Data</h3>
                    <p className="text-slate-600 leading-relaxed">
                      If you communicate with us via email or other channels, we collect and retain your communications for record-keeping and service improvement purposes.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">2.3 Cookies and Tracking</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We use cookies and similar tracking technologies to enhance your browsing experience. These include both session-based and persistent cookies. You can control cookie settings through your browser settings.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">2.4 Analytics Data</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We use analytics tools to collect information about how you interact with our website, including pages visited, time spent, and device information. This helps us improve our services and user experience.
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">3. How We Use Your Information</h2>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To respond to your inquiries and provide requested information</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To send service updates and relevant communications</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To improve our website and services</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To analyze website usage and performance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To comply with legal obligations</span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">4. Data Sharing</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share information only in the following circumstances:
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>With service providers who assist in operating our website and conducting business</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>When required by law or legal process</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>To protect our rights, privacy, safety, or property</span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">5. Data Security</h2>
                <p className="text-slate-600 leading-relaxed">
                  We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. This includes SSL encryption for data transmission. However, no method of transmission over the internet is completely secure.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">6. Third-Party Integrations</h2>
                <p className="text-slate-600 leading-relaxed">
                  Our website may include links to third-party websites and services. We are not responsible for the privacy practices of these external sites. Please review their privacy policies before providing any personal information.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">7. Your Rights</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Access the personal information we hold about you</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Request correction of inaccurate data</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Request deletion of your data (subject to legal requirements)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Opt-out of marketing communications</span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">8. Cookies Policy</h2>
                <p className="text-slate-600 leading-relaxed">
                  Our website uses cookies to enhance your experience. Most browsers allow you to refuse cookies or alert you when cookies are being sent. For detailed information about how cookies are used, please refer to your browser's help function or contact us directly.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">9. Policy Updates</h2>
                <p className="text-slate-600 leading-relaxed">
                  We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of significant changes by updating the "Last updated" date and, when appropriate, by email.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">Contact Us</h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  If you have questions about this Privacy Policy or our privacy practices, please contact us:
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail size={20} className="text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A] mb-1">Email</p>
                      <a
                        href="mailto:support@shapsoftech.com"
                        className="text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        support@shapsoftech.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone size={20} className="text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A] mb-1">Phone</p>
                      <a
                        href="tel:+919625568909"
                        className="text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        +91 9625568909
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin size={20} className="text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-[#0B1F3A] mb-1">Location</p>
                      <p className="text-slate-600">Delhi, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Back to Footer */}
        <div className="mt-12 pt-8 border-t border-slate-100">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            <ChevronRight size={16} className="rotate-180" />
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
