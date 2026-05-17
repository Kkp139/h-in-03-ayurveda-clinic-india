"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is Panchkarma?",
    a: "Panchkarma is the cornerstone of Ayurvedic healing — a comprehensive detoxification and rejuvenation program consisting of five classical procedures: Vamana (therapeutic emesis), Virechana (purgation), Basti (medicated enema), Nasyam (nasal treatment), and Raktamokshana (bloodletting). These procedures systematically eliminate accumulated toxins (ama) from body tissues, restoring natural balance.",
  },
  {
    q: "How long does a typical treatment last?",
    a: "Treatment duration depends on your health condition and goals. A single session (e.g., Abhyanga or Shirodhara) lasts 45–75 minutes. For therapeutic Panchkarma, we recommend a minimum of 7 days for rejuvenation, 14 days for deep cleansing, and 21 days for chronic conditions. The physician will assess and recommend an appropriate duration during your initial consultation.",
  },
  {
    q: "Do I need to follow a diet during treatment?",
    a: "Yes — diet (Pathya) is an essential component of Ayurvedic treatment. During Panchkarma, a customized Ayurvedic diet is prescribed by Dr. Ramesh. This typically involves light, easily digestible foods that support the detoxification process. We provide detailed dietary guidelines and, for inpatients, coordinate with partner accommodation for diet-appropriate meals.",
  },
  {
    q: "Can NRI/foreign patients take treatments?",
    a: "Absolutely. We warmly welcome international and NRI patients. Our process is designed to make the journey smooth: teleconsultation before travel, airport pickup, accommodation tie-up, visa invitation letter support, and comprehensive care throughout your stay. Packages are available in USD, AUD, and GBP for transparent pricing.",
  },
  {
    q: "Is accommodation available near the center?",
    a: "Yes. We have partnerships with hotels and guesthouses within walking distance of our center. These accommodations offer Ayurvedic diet-friendly meal options and our team coordinates between the center and accommodation to ensure dietary compliance during treatment. For 14-day and 21-day packages, we provide accommodation assistance as part of the package.",
  },
  {
    q: "What conditions does Ayurveda treat effectively?",
    a: "Ayurveda is particularly effective for: chronic joint conditions (arthritis, spondylitis), skin disorders (psoriasis, eczema, vitiligo), stress-related conditions (anxiety, insomnia, burnout), digestive disorders (IBS, constipation, acidity), hormonal imbalances (PCOS, thyroid), obesity and metabolic syndrome, neurological issues, and general rejuvenation. We recommend a consultation to assess your specific condition.",
  },
  {
    q: "How is your Ayurveda different from general massage centers?",
    a: "This is an important distinction. At Vaidyaraj, all treatments are prescribed and supervised by Dr. Ramesh Sharma BAMS — a qualified Ayurvedic physician. Treatments use classical formulations and medicated oils prepared according to traditional texts, not commercial spa-grade products. Our therapists are formally trained in Kerala-style techniques. This is clinical Ayurveda, not a wellness spa.",
  },
  {
    q: "Can I consult online before booking?",
    a: "Yes. We offer teleconsultation via video call (WhatsApp or Zoom) before you commit to any package. This is especially useful for NRI and international patients who want to understand their treatment plan before traveling. Initial teleconsultation is complimentary for 21-day package enquiries and available at a nominal fee for shorter packages.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Frequently Asked</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Your Questions, Answered
          </h2>
          <p className="text-amber-800/70 text-lg">
            Everything you need to know before beginning your Ayurvedic healing journey.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: "easeOut" as const }}
              className="border border-amber-200 rounded-2xl overflow-hidden bg-amber-50"
            >
              <button
                className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-amber-100 transition-colors"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                aria-expanded={openIdx === idx}
              >
                <span className="font-semibold text-amber-900 text-sm sm:text-base">{faq.q}</span>
                <motion.span
                  animate={{ rotate: openIdx === idx ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-amber-600 text-xl flex-shrink-0"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" as const }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm text-amber-800/80 leading-relaxed border-t border-amber-200 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-10 text-center bg-amber-50 border border-amber-200 rounded-2xl p-6"
        >
          <p className="text-amber-800/80 mb-4">Still have questions? Chat directly with our team.</p>
          <a
            href={`https://wa.me/919876543210?text=${encodeURIComponent("Namaste! I have a question about Ayurveda treatments at Vaidyaraj.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            💬 Ask on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
