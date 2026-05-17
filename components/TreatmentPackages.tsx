"use client";

import { motion } from "framer-motion";

const packages = [
  {
    name: "7-Day Rejuvenation",
    priceINR: "₹21,000",
    subtitle: "Perfect introduction to Ayurveda",
    emoji: "🌿",
    highlight: false,
    inclusions: [
      "Daily Abhyanga (full body oil massage)",
      "Basic Panchkarma consultation",
      "Shirodhara (2 sessions)",
      "Nasyam therapy",
      "Customized herbal diet plan",
      "Yoga & Pranayama guidance",
      "Herbal supplements included",
    ],
    accommodation: "Accommodation assistance available nearby",
    cta: "Enquire Now",
  },
  {
    name: "14-Day Deep Cleanse",
    priceINR: "₹38,000",
    subtitle: "Most popular — complete Panchkarma",
    emoji: "🪷",
    highlight: true,
    inclusions: [
      "Full 5-procedure Panchkarma",
      "Daily Abhyanga + Shirodhara",
      "Basti therapy (colon cleanse)",
      "Kizhi & Pizhichil sessions",
      "Nasyam therapy",
      "Personalized Ayurvedic diet",
      "Yoga, meditation & breathing",
      "Herbal supplements for 30 days",
    ],
    accommodation: "Partner accommodation with 15% discount",
    cta: "Book This Package",
  },
  {
    name: "21-Day Complete Healing",
    priceINR: "₹58,000",
    subtitle: "Full transformation & disease reversal",
    emoji: "✨",
    highlight: false,
    inclusions: [
      "Complete Panchkarma protocol",
      "All 8 classical treatments",
      "Daily physician consultation",
      "Comprehensive Ayurvedic diet",
      "Morning yoga & evening meditation",
      "Herbal supplements for 60 days",
      "Post-treatment follow-up calls",
      "NRI: includes teleconsultation setup",
    ],
    accommodation: "Complimentary accommodation arrangement",
    cta: "Enquire Now",
  },
];

export default function TreatmentPackages() {
  return (
    <section id="packages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Treatment Packages</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Choose Your Healing Journey
          </h2>
          <p className="text-amber-800/70 max-w-xl mx-auto text-lg">
            All packages include physician consultation, customized treatment plan, and post-treatment guidance.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: "easeOut" as const }}
              whileHover={{
                y: -8,
                boxShadow: pkg.highlight
                  ? "0 30px 60px rgba(120, 53, 15, 0.25)"
                  : "0 20px 40px rgba(120, 53, 15, 0.12)",
              }}
              className={`rounded-3xl flex flex-col border-2 overflow-hidden transition-shadow ${
                pkg.highlight
                  ? "border-amber-600 bg-amber-700 text-white"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              {pkg.highlight && (
                <div className="bg-amber-600 text-amber-100 text-xs font-bold uppercase tracking-widest py-2 text-center">
                  Most Popular
                </div>
              )}
              <div className="p-7 flex flex-col flex-1">
                <div className="text-4xl mb-3">{pkg.emoji}</div>
                <h3 className={`text-xl font-bold mb-1 ${pkg.highlight ? "text-white" : "text-amber-900"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-4 ${pkg.highlight ? "text-amber-200" : "text-amber-600"}`}>
                  {pkg.subtitle}
                </p>
                <div className={`text-4xl font-bold mb-6 ${pkg.highlight ? "text-yellow-300" : "text-amber-700"}`}>
                  {pkg.priceINR}
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {pkg.inclusions.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2 text-sm ${
                        pkg.highlight ? "text-amber-100" : "text-amber-800"
                      }`}
                    >
                      <span className={`mt-0.5 w-4 h-4 flex-shrink-0 rounded-full flex items-center justify-center text-xs ${
                        pkg.highlight ? "bg-yellow-400 text-amber-900" : "bg-green-100 text-green-700"
                      }`}>
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={`text-xs mb-6 p-3 rounded-xl ${
                  pkg.highlight ? "bg-amber-600 text-amber-200" : "bg-amber-100 text-amber-700"
                }`}>
                  🏨 {pkg.accommodation}
                </div>

                <a
                  href={`https://wa.me/919876543210?text=${encodeURIComponent(`Namaste! I'm interested in the ${pkg.name} package (${pkg.priceINR}). Please share more details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center font-semibold py-3 px-6 rounded-full transition-colors ${
                    pkg.highlight
                      ? "bg-white text-amber-800 hover:bg-amber-50"
                      : "bg-amber-700 text-white hover:bg-amber-800"
                  }`}
                >
                  {pkg.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-amber-600/70 mt-8"
        >
          * All prices are indicative. Final pricing after physician consultation. GST as applicable.
        </motion.p>
      </div>
    </section>
  );
}
