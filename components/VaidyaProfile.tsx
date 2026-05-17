"use client";

import { motion } from "framer-motion";

const credentials = [
  { icon: "🎓", label: "BAMS", detail: "Bachelor of Ayurvedic Medicine & Surgery" },
  { icon: "🏛️", label: "Gujarat Medical Council", detail: "Reg. No. GMC-AY-04821" },
  { icon: "🌿", label: "Kerala Training", detail: "Kottakkal Arya Vaidya Sala, 3 years" },
  { icon: "📜", label: "Ministry of AYUSH", detail: "Certified Panchakarma Specialist" },
];

const specialties = [
  "Joint disorders & Arthritis",
  "Skin diseases (Psoriasis, Eczema)",
  "Stress, Anxiety & Depression",
  "Digestive disorders",
  "Hormonal imbalances",
  "Obesity & Metabolic disorders",
];

export default function VaidyaProfile() {
  return (
    <section id="vaidya" className="py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Meet Your Vaidya</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2">
            Dr. Ramesh Sharma BAMS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Portrait placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
          >
            <div className="relative">
              <div className="w-full aspect-square max-w-sm mx-auto bg-amber-100 rounded-3xl border-2 border-amber-300 flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <div className="text-8xl mb-4">👨‍⚕️</div>
                  <div className="text-amber-700 font-bold text-lg">Dr. Ramesh Sharma</div>
                  <div className="text-green-700 font-medium text-sm">BAMS, Panchakarma Specialist</div>
                  <div className="text-amber-600 text-xs mt-1">20+ Years Experience</div>
                </div>
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" as const }}
                className="absolute -bottom-4 -right-4 bg-white border border-amber-200 shadow-lg rounded-2xl px-4 py-3 text-center"
              >
                <div className="text-2xl font-bold text-amber-700">20+</div>
                <div className="text-xs text-amber-600 font-medium">Years Practice</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
            className="space-y-6"
          >
            <div className="prose prose-amber max-w-none">
              <p className="text-amber-800/80 leading-relaxed text-lg">
                Dr. Ramesh Sharma began his Ayurvedic journey in the ancient tradition of Kerala — spending 3 formative years at the renowned Kottakkal Arya Vaidya Sala, mastering classical Panchakarma and Kerala-specific treatments like Pizhichil and Shirodhara.
              </p>
              <p className="text-amber-800/80 leading-relaxed">
                For over 20 years, he has been treating patients from across India and internationally at our Ahmedabad center — combining time-tested classical protocols with modern diagnostic understanding. Every herb used in treatment is sourced directly from certified organic farms in Kerala and the Himalayas.
              </p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {credentials.map((cred) => (
                <div
                  key={cred.label}
                  className="flex items-start gap-3 bg-white border border-amber-200 rounded-xl p-3 shadow-sm"
                >
                  <span className="text-2xl">{cred.icon}</span>
                  <div>
                    <div className="font-bold text-amber-900 text-sm">{cred.label}</div>
                    <div className="text-xs text-amber-700/70">{cred.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Specialties */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
              <h4 className="font-bold text-green-800 mb-3">Areas of Specialty</h4>
              <div className="grid grid-cols-2 gap-2">
                {specialties.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-green-700">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Herb story */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <h4 className="font-bold text-amber-900 mb-2">🌿 Our Herb Sourcing Promise</h4>
              <p className="text-sm text-amber-800/70 leading-relaxed">
                All medicinal herbs and oils used in treatments are sourced directly from our trusted network of certified organic farmers in Kerala, Uttarakhand, and Himachal Pradesh. No synthetic additives, no fillers — just pure Ayurvedic formulations as prescribed in classical texts.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
