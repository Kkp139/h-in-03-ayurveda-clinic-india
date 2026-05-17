"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Anita Desai",
    location: "Ahmedabad, Gujarat",
    flag: "🇮🇳",
    rating: 5,
    condition: "Rheumatoid Arthritis",
    before: "Could barely walk, joints swollen and painful for 3 years",
    after: "After 21-day Panchkarma, pain reduced by 70%. Walking normally again.",
    quote:
      "I had lost hope in getting better. Dr. Ramesh's approach was holistic — not just my joints, but my diet, sleep, and mindset. I am truly grateful.",
  },
  {
    name: "Vikram Patel",
    location: "Surat, Gujarat",
    flag: "🇮🇳",
    rating: 5,
    condition: "Chronic Stress & Anxiety",
    before: "Severe anxiety, insomnia, panic attacks — couldn't function normally",
    after: "After 14-day deep cleanse with Shirodhara, sleeping 7-8 hours peacefully.",
    quote:
      "Shirodhara felt like someone pressed a reset button on my mind. Within 3 days I slept through the night for the first time in 2 years.",
  },
  {
    name: "Sunita Krishnamurthy",
    location: "Bengaluru, Karnataka",
    flag: "🇮🇳",
    rating: 5,
    condition: "Psoriasis",
    before: "Severe psoriasis covering 40% body, tried all allopathic treatments",
    after: "After 21 days + 60 days herbal protocol, psoriasis cleared by 85%.",
    quote:
      "Ayurveda goes to the root cause, not just symptoms. The treatment was completely natural and safe. My skin hasn't looked this good in 10 years.",
  },
  {
    name: "Rajan Nair",
    location: "Dubai, UAE (NRI)",
    flag: "🇦🇪",
    rating: 5,
    condition: "Obesity & Metabolic Syndrome",
    before: "Weight 108kg, diabetes pre-diabetic, fatty liver",
    after: "Lost 12kg in 21 days. Blood sugar normalized. Feel 10 years younger.",
    quote:
      "Coming from Dubai specifically for this. The pre-travel consultation with Dr. Ramesh set my expectations perfectly. The transformation has been remarkable.",
  },
  {
    name: "Meera Shah",
    location: "Mumbai, Maharashtra",
    flag: "🇮🇳",
    rating: 5,
    condition: "Hormonal Imbalance / PCOS",
    before: "Irregular cycles, weight gain, mood swings — PCOS diagnosis for 4 years",
    after: "After 14-day treatment + continued herbal protocol, cycles regular for 6 months.",
    quote:
      "Dr. Ramesh explained everything about my Pitta imbalance and how PCOS is connected. The diet changes alone made a massive difference within weeks.",
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="text-amber-500 text-sm">★</span>
    ))}
  </div>
);

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-amber-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Patient Stories</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Real Healing, Real Lives
          </h2>
          <p className="text-amber-800/70 max-w-xl mx-auto text-lg">
            2,000+ patients have experienced the power of authentic Ayurveda at Vaidyaraj. Here are a few of their stories.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" as const }}
              className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm flex flex-col"
            >
              {/* Condition badge */}
              <div className="mb-4">
                <span className="inline-block bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
                  {review.condition}
                </span>
              </div>

              {/* Before/After */}
              <div className="space-y-2 mb-4">
                <div className="flex gap-2 text-xs">
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded-lg font-medium flex-shrink-0">Before</span>
                  <span className="text-amber-800/70">{review.before}</span>
                </div>
                <div className="flex gap-2 text-xs">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg font-medium flex-shrink-0">After</span>
                  <span className="text-amber-800/70">{review.after}</span>
                </div>
              </div>

              {/* Quote */}
              <p className="text-amber-800/80 italic text-sm leading-relaxed flex-1 mb-4">
                &ldquo;{review.quote}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-amber-100 pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{review.flag}</span>
                  <div>
                    <div className="font-bold text-amber-900 text-sm">{review.name}</div>
                    <div className="text-xs text-amber-600">{review.location}</div>
                  </div>
                </div>
                <Stars count={review.rating} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white border border-amber-200 rounded-2xl px-6 py-4 shadow-sm">
            <div className="text-3xl font-bold text-amber-700">4.9</div>
            <div>
              <Stars count={5} />
              <div className="text-xs text-amber-600 mt-0.5">Based on 340+ Google Reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
