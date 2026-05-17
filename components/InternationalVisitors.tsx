"use client";

import { motion } from "framer-motion";

const packages = [
  {
    name: "7-Day Rejuvenation",
    priceUSD: "$350",
    priceAUD: "A$530",
    priceGBP: "£275",
  },
  {
    name: "14-Day Deep Cleanse",
    priceUSD: "$640",
    priceAUD: "A$975",
    priceGBP: "£505",
  },
  {
    name: "21-Day Complete Healing",
    priceUSD: "$975",
    priceAUD: "A$1,480",
    priceGBP: "£770",
  },
];

const services = [
  {
    icon: "✈️",
    title: "Airport Pickup & Drop",
    desc: "Complimentary pickup from Ahmedabad International Airport for packages 14 days and above.",
  },
  {
    icon: "🏨",
    title: "Accommodation Tie-Up",
    desc: "Partner hotels within walking distance of the center — Ayurvedic diet-friendly meals available.",
  },
  {
    icon: "📱",
    title: "Pre-Travel Teleconsultation",
    desc: "Online consultation with Dr. Ramesh before you travel, to prepare your personalized treatment plan.",
  },
  {
    icon: "🌐",
    title: "Visa Letter Support",
    desc: "Official invitation letter for medical visa applications provided on request.",
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    location: "London, UK",
    flag: "🇬🇧",
    quote:
      "I came for my chronic psoriasis that no Western medicine had been able to help. After 21 days with Dr. Ramesh, my skin is 80% clearer. Absolutely life-changing.",
  },
  {
    name: "Priya Mehta",
    location: "New Jersey, USA",
    flag: "🇺🇸",
    quote:
      "As an NRI, I was skeptical at first. The teleconsultation before I flew to India was incredibly reassuring. The 14-day package was worth every penny — my anxiety is completely under control.",
  },
  {
    name: "James Thornton",
    location: "Melbourne, Australia",
    flag: "🇦🇺",
    quote:
      "Flew from Australia specifically for Panchakarma. The center is authentic, the team is professional, and Dr. Ramesh's knowledge is phenomenal. Already planning my return trip.",
  },
];

export default function InternationalVisitors() {
  return (
    <section id="international" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">NRI & International Patients</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Come Heal in India
          </h2>
          <p className="text-amber-800/70 max-w-xl mx-auto text-lg">
            World-class Ayurvedic care at a fraction of the cost. We&apos;ve helped patients from the UK, USA, Australia, UAE, and Canada restore their health.
          </p>
        </motion.div>

        {/* Package pricing in international currencies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="bg-amber-50 border border-amber-200 rounded-3xl p-8 mb-14 overflow-x-auto"
        >
          <h3 className="text-xl font-bold text-amber-900 mb-6 text-center">Package Pricing for International Visitors</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-amber-300">
                <th className="text-left py-3 px-4 text-amber-800 font-bold">Package</th>
                <th className="text-center py-3 px-4 text-amber-800 font-bold">🇺🇸 USD</th>
                <th className="text-center py-3 px-4 text-amber-800 font-bold">🇦🇺 AUD</th>
                <th className="text-center py-3 px-4 text-amber-800 font-bold">🇬🇧 GBP</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg, idx) => (
                <tr key={pkg.name} className={idx % 2 === 0 ? "bg-white/50" : ""}>
                  <td className="py-3 px-4 font-medium text-amber-900">{pkg.name}</td>
                  <td className="py-3 px-4 text-center text-green-700 font-bold">{pkg.priceUSD}</td>
                  <td className="py-3 px-4 text-center text-green-700 font-bold">{pkg.priceAUD}</td>
                  <td className="py-3 px-4 text-center text-green-700 font-bold">{pkg.priceGBP}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-amber-600/70 mt-4 text-center">
            * Prices approximate based on current exchange rates. Confirmed in INR at time of booking.
          </p>
        </motion.div>

        {/* Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" as const }}
              className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-5 text-center"
            >
              <div className="text-4xl mb-3">{svc.icon}</div>
              <h4 className="font-bold text-amber-900 mb-2">{svc.title}</h4>
              <p className="text-sm text-amber-800/70 leading-relaxed">{svc.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* International Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-amber-900 text-center mb-8">
            Heard From Our International Patients
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6, ease: "easeOut" as const }}
                className="bg-amber-50 border border-amber-200 rounded-2xl p-6"
              >
                <p className="text-amber-800/80 italic leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{t.flag}</span>
                  <div>
                    <div className="font-bold text-amber-900 text-sm">{t.name}</div>
                    <div className="text-xs text-amber-600">{t.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={`https://wa.me/919876543210?text=${encodeURIComponent("Namaste! I'm an international/NRI patient interested in Ayurveda treatment at Vaidyaraj. Please guide me on the process.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-colors"
          >
            💬 WhatsApp for International Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}
