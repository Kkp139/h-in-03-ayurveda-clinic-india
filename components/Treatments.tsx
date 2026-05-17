"use client";

import { motion } from "framer-motion";

const treatments = [
  {
    emoji: "🌊",
    sanskrit: "Panchakarma",
    name: "5-Day Cleanse",
    description:
      "The ultimate Ayurvedic detox — five classical procedures to eliminate deep-seated toxins (ama) from body tissues.",
    benefits: ["Deep cellular detox", "Immunity boost", "Chronic disease reversal"],
    duration: "5 days",
  },
  {
    emoji: "💧",
    sanskrit: "Shirodhara",
    name: "Oil on Forehead",
    description:
      "Warm medicated oil poured in a steady stream on the forehead — calms the nervous system and relieves anxiety.",
    benefits: ["Stress relief", "Better sleep", "Mental clarity"],
    duration: "45 min",
  },
  {
    emoji: "🤲",
    sanskrit: "Abhyanga",
    name: "Full Body Massage",
    description:
      "Synchronized full-body warm oil massage by two therapists. Nourishes skin, improves circulation, calms Vata.",
    benefits: ["Muscle relaxation", "Skin nourishment", "Vata balance"],
    duration: "60 min",
  },
  {
    emoji: "🌬️",
    sanskrit: "Nasyam",
    name: "Nasal Treatment",
    description:
      "Medicated oils or herbal preparations administered through the nostrils — the gateway to the brain and consciousness.",
    benefits: ["Sinus relief", "Headache cure", "Memory improvement"],
    duration: "30 min",
  },
  {
    emoji: "🌿",
    sanskrit: "Basti",
    name: "Colon Cleanse",
    description:
      "Medicated enema therapy — considered the most powerful Panchakarma treatment for Vata disorders.",
    benefits: ["Colon health", "Joint pain relief", "Vata disorders"],
    duration: "45 min",
  },
  {
    emoji: "🫚",
    sanskrit: "Kizhi",
    name: "Herbal Pouch Massage",
    description:
      "Warm linen boluses filled with herbal powders or rice are used to massage the body for pain relief.",
    benefits: ["Arthritis relief", "Stiffness", "Nerve pain"],
    duration: "60 min",
  },
  {
    emoji: "✨",
    sanskrit: "Pizhichil",
    name: "Oil Bath",
    description:
      "Warm medicated oil is poured continuously all over the body while two therapists massage simultaneously.",
    benefits: ["Paralysis", "Neurological disorders", "Rejuvenation"],
    duration: "75 min",
  },
  {
    emoji: "🌾",
    sanskrit: "Udvartana",
    name: "Powder Massage",
    description:
      "Vigorous massage with herbal powders — excellent for obesity, skin disorders, and Kapha imbalance.",
    benefits: ["Weight reduction", "Skin glow", "Kapha balance"],
    duration: "45 min",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Treatments() {
  return (
    <section id="treatments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Ancient Wisdom</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Our Ayurvedic Treatments
          </h2>
          <p className="text-amber-800/70 max-w-xl mx-auto text-lg">
            Authentic classical treatments performed by trained Kerala-style therapists under the supervision of Dr. Ramesh Sharma BAMS.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {treatments.map((t) => (
            <motion.div
              key={t.sanskrit}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(120, 53, 15, 0.12)" }}
              className="bg-amber-50 border border-amber-200 rounded-2xl p-6 cursor-default transition-shadow"
            >
              <div className="text-4xl mb-3">{t.emoji}</div>
              <div className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">{t.sanskrit}</div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">{t.name}</h3>
              <p className="text-amber-800/70 text-sm leading-relaxed mb-4">{t.description}</p>
              <ul className="space-y-1 mb-4">
                {t.benefits.map((b) => (
                  <li key={b} className="text-xs text-green-700 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-1.5 text-xs text-amber-600 font-medium border-t border-amber-200 pt-3">
                <span>⏱</span> Duration: {t.duration}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
