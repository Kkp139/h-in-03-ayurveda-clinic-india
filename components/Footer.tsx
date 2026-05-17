"use client";

import { motion } from "framer-motion";

const treatmentLinks = [
  "Panchkarma",
  "Shirodhara",
  "Abhyanga",
  "Nasyam",
  "Basti",
  "Kizhi",
  "Pizhichil",
  "Udvartana",
];

const quickLinks = [
  { label: "About Dr. Ramesh Sharma", href: "#vaidya" },
  { label: "Treatment Packages", href: "#packages" },
  { label: "Dosha Quiz", href: "#dosha-quiz" },
  { label: "International Patients", href: "#international" },
  { label: "Patient Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Consultation", href: "#booking" },
];

export default function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🪷</span>
              <div>
                <div className="font-bold text-white text-xl">Vaidyaraj</div>
                <div className="text-xs text-amber-300">Ayurveda & Panchakarma Center</div>
              </div>
            </div>
            <p className="text-sm text-amber-200/70 leading-relaxed mb-4">
              Authentic Kerala Ayurveda and Panchkarma treatments in Ahmedabad, Gujarat. BAMS qualified Vaidya with 20+ years experience.
            </p>
            {/* Certification badges */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-amber-800 border border-amber-600 text-amber-200 text-xs px-3 py-1 rounded-full">
                🎓 BAMS Qualified
              </span>
              <span className="bg-amber-800 border border-amber-600 text-amber-200 text-xs px-3 py-1 rounded-full">
                🏛️ Ministry of AYUSH
              </span>
              <span className="bg-amber-800 border border-amber-600 text-amber-200 text-xs px-3 py-1 rounded-full">
                📜 Gujarat Medical Council
              </span>
            </div>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="font-bold text-white mb-4">Treatments</h4>
            <ul className="space-y-2">
              {treatmentLinks.map((t) => (
                <li key={t}>
                  <a href="#treatments" className="text-sm text-amber-200/70 hover:text-amber-200 transition-colors">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-amber-200/70 hover:text-amber-200 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-amber-200/70">
              <div className="flex items-start gap-2">
                <span className="text-base">📍</span>
                <span>Vaidyaraj Ayurveda & Panchakarma Center<br />Navrangpura, Ahmedabad<br />Gujarat 380009, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+919876543210" className="hover:text-amber-200 transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span>💬</span>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-200 transition-colors"
                >
                  WhatsApp: +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:info@vaidyarajayurveda.in" className="hover:text-amber-200 transition-colors">
                  info@vaidyarajayurveda.in
                </a>
              </div>
              <div className="flex items-start gap-2">
                <span>🕐</span>
                <span>Mon–Sat: 9:00 AM – 7:00 PM<br />Sunday: By appointment</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SEO paragraph */}
        <div className="border-t border-amber-800 mt-10 pt-8">
          <p className="text-xs text-amber-200/40 leading-relaxed max-w-4xl">
            Vaidyaraj Ayurveda & Panchakarma Center is a premier Ayurvedic clinic in Ahmedabad, Gujarat, India. We offer authentic Kerala Panchkarma treatments including Shirodhara, Abhyanga, Nasyam, Basti, Kizhi, Pizhichil, and Udvartana under the supervision of Dr. Ramesh Sharma BAMS — a Ministry of AYUSH certified Panchakarma specialist with 20+ years of clinical experience. Our center serves patients from Ahmedabad, Surat, Vadodara, Mumbai, and internationally from the UK, USA, Australia, UAE, and Canada. We specialize in treating joint disorders, skin diseases, stress and anxiety, digestive issues, hormonal imbalances, and obesity through natural Ayurvedic protocols. NRI consultations available via teleconsultation.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-amber-800 mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-amber-200/40">
            © 2025 Vaidyaraj Ayurveda & Panchakarma Center. All rights reserved.
          </p>
          <p className="text-xs text-amber-200/40">
            Reg. No. GMC-AY-04821 | Ministry of AYUSH Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
