import Link from "next/link";
import Image from "next/image";
import { Zap, Mail, Phone, Globe } from "lucide-react";

// Social icons as SVGs (lucide v1.x removed some brand icons)
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Custom Software", href: "/services" },
    { label: "Web Development", href: "/services" },
    { label: "Mobile Apps", href: "/services" },
    { label: "Cloud Solutions", href: "/services" },
    { label: "AI & Automation", href: "/services" },
    { label: "IT Consulting", href: "/services" },
  ],
  Solutions: [
    { label: "Enterprise Solutions", href: "/solutions" },
    { label: "Digital Transformation", href: "/solutions" },
    { label: "HR Tech", href: "/solutions" },
    { label: "ATS Solutions", href: "/solutions" },
    { label: "CRM/ERP", href: "/solutions" },
  ],
  Technologies: [
    { label: "React / Next.js", href: "/technologies" },
    { label: "Java / Spring Boot", href: "/technologies" },
    { label: "Node.js", href: "/technologies" },
    { label: "AWS / Cloud", href: "/technologies" },
    { label: "Docker / Kubernetes", href: "/technologies" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white">
      {/* ATS Banner */}
      <div className="border-b border-slate-800 bg-[#0d2645]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-base text-white">ATS Resume Creator — Stand Out With Every Application</p>
            <p className="text-slate-400 text-sm mt-0.5">AI-powered resume builder that gets past ATS filters and lands more interviews.</p>
          </div>
          <a
            href="https://hiringeasy.co.in"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            <Zap size={14} />
            Try Free
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src="/shap_softech_logo.png"
                  alt="Shap Softech Logo"
                  width={100}
                  height={30}
                  className="h-8 w-auto object-contain"
                  priority
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Modern software development and IT consulting. We help startups and growing businesses build scalable digital products and reliable technology solutions. Founded 2026.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
                { icon: TwitterIcon, href: "#", label: "Twitter" },
                { icon: GithubIcon, href: "#", label: "GitHub" },
                { icon: FacebookIcon, href: "#", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors text-slate-400 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-blue-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-slate-800 pt-8 grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <Mail size={16} className="text-blue-400 shrink-0" />
            <span>support@shapsoftech.com</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <Phone size={16} className="text-blue-400 shrink-0" />
            <span>+91 9625568909</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <Globe size={16} className="text-blue-400 shrink-0" />
            <span>shapsoftech.com</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Shap Softech. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
