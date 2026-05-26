"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import { FadeUp } from "@/components/AnimateIn";

export default function TermsOfServicePage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-[#0B1F3A] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Terms of Service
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
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">1. Acceptance of Terms</h2>
                <p className="text-slate-600 leading-relaxed">
                  By accessing and using this website and our services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">2. Use License</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Permission is granted to temporarily download one copy of the materials (information or software) on Shap Softech's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Modify or copy the materials</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Use the materials for any commercial purpose or for any public display</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Attempt to decompile or reverse engineer any software contained on the website</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Remove any copyright or other proprietary notations from the materials</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>Transfer the materials to another person or "mirror" the materials on any other server</span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">3. Disclaimer</h2>
                <p className="text-slate-600 leading-relaxed">
                  The materials on Shap Softech's website are provided on an 'as is' basis. Shap Softech makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">4. Limitations</h2>
                <p className="text-slate-600 leading-relaxed">
                  In no event shall Shap Softech or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Shap Softech's website, even if Shap Softech or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">5. Accuracy of Materials</h2>
                <p className="text-slate-600 leading-relaxed">
                  The materials appearing on Shap Softech's website could include technical, typographical, or photographic errors. Shap Softech does not warrant that any of the materials on its website are accurate, complete, or current. Shap Softech may make changes to the materials contained on its website at any time without notice.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">6. Links</h2>
                <p className="text-slate-600 leading-relaxed">
                  Shap Softech has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Shap Softech of the site. Use of any such linked website is at the user's own risk.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">7. Modifications</h2>
                <p className="text-slate-600 leading-relaxed">
                  Shap Softech may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">8. Service Terms & Engagement</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">8.1 Project Communication</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Project scope, timeline, and pricing must be clearly documented in a written agreement before work commences. Any changes to scope require written approval and may affect timeline and costs.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">8.2 Intellectual Property</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Client-specific code and deliverables created for your project become your property upon full payment. Pre-existing tools, frameworks, or methodologies remain our property.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2">8.3 Payment Terms</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Payment terms will be specified in the project agreement. Invoices are due within the agreed timeframe. Delays in payment may result in project suspension.
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">9. Third-Party Services</h2>
                <p className="text-slate-600 leading-relaxed">
                  Our website may include third-party services, tools, or content. We are not responsible for the availability or functionality of these external services. Your use of third-party services is governed by their terms of service.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-4">10. Governing Law</h2>
                <p className="text-slate-600 leading-relaxed">
                  These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>
              </div>
            </FadeUp>

            <FadeUp>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">Questions About These Terms?</h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us:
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
