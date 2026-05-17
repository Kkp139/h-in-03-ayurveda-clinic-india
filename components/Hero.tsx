"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2,000+", label: "Patients Healed" },
  { value: "20 Yrs", label: "Practice Experience" },
  { value: "15+", label: "Treatments Available" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50 to-green-50 pt-16">
      {/* Decorative leaf patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 text-7xl opacity-10 rotate-[-15deg]">🌿</div>
        <div className="absolute top-40 right-16 text-8xl opacity-10 rotate-[20deg]">🪷</div>
        <div className="absolute bottom-32 left-20 text-6xl opacity-10 rotate-[10deg]">🌱</div>
        <div className="absolute bottom-20 right-10 text-7xl opacity-10 rotate-[-20deg]">🌿</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-200/20 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-800 border border-green-200 text-sm font-medium px-4 py-1.5 rounded-full">
              <span>🌿</span> BAMS Qualified Vaidya · Ministry of AYUSH Registered
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-amber-900 leading-tight"
          >
            Heal Naturally,{" "}
            <span className="text-green-700">Live Completely</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-amber-800/80 max-w-2xl mx-auto leading-relaxed"
          >
            Authentic Panchkarma & Kerala Ayurveda Treatments &bull; BAMS Qualified Vaidya &bull; 20+ Years Experience
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-2"
          >
            <a
              href="#booking"
              className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              📅 Book Consultation
            </a>
            <a
              href="#packages"
              className="bg-white hover:bg-amber-50 text-amber-800 font-semibold px-8 py-3.5 rounded-full border-2 border-amber-300 shadow transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              🌿 View Packages
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 pt-8 max-w-xl mx-auto"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/70 backdrop-blur rounded-2xl p-4 border border-amber-200 shadow-sm"
              >
                <div className="text-2xl sm:text-3xl font-bold text-amber-700">{stat.value}</div>
                <div className="text-xs sm:text-sm text-amber-800/70 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Trust line */}
          <motion.p variants={itemVariants} className="text-sm text-amber-700/60 pt-2">
            Serving patients from India, UK, USA, Australia & UAE
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
