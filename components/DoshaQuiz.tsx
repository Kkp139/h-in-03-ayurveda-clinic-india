"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const questions = [
  {
    id: 0,
    question: "How would you describe your body frame?",
    options: [
      { label: "Thin, light, hard to gain weight", dosha: "vata" },
      { label: "Medium, muscular, athletic build", dosha: "pitta" },
      { label: "Broad, sturdy, gains weight easily", dosha: "kapha" },
    ],
  },
  {
    id: 1,
    question: "How is your sleep pattern?",
    options: [
      { label: "Light sleeper, wake often, anxious dreams", dosha: "vata" },
      { label: "Sound sleeper, vivid dreams, wake refreshed", dosha: "pitta" },
      { label: "Deep, long sleep, hard to wake, feel groggy", dosha: "kapha" },
    ],
  },
  {
    id: 2,
    question: "How is your digestion?",
    options: [
      { label: "Irregular, gas, bloating, constipation", dosha: "vata" },
      { label: "Strong appetite, acid, heartburn if meals delayed", dosha: "pitta" },
      { label: "Slow digestion, feel heavy after eating", dosha: "kapha" },
    ],
  },
  {
    id: 3,
    question: "How do you handle stress?",
    options: [
      { label: "Worry, anxiety, overwhelmed easily", dosha: "vata" },
      { label: "Irritable, frustrated, competitive", dosha: "pitta" },
      { label: "Calm, withdrawn, hold onto things", dosha: "kapha" },
    ],
  },
  {
    id: 4,
    question: "How is your skin and hair?",
    options: [
      { label: "Dry, rough skin; thin, dry hair", dosha: "vata" },
      { label: "Oily skin, prone to rashes; fine, early grey", dosha: "pitta" },
      { label: "Thick, oily, smooth skin; thick hair", dosha: "kapha" },
    ],
  },
  {
    id: 5,
    question: "What describes your energy levels?",
    options: [
      { label: "Quick bursts of energy followed by exhaustion", dosha: "vata" },
      { label: "Intense, focused energy, burn out under pressure", dosha: "pitta" },
      { label: "Steady, sustained energy, slow to start", dosha: "kapha" },
    ],
  },
];

const doshaResults = {
  vata: {
    name: "Vata",
    element: "Air & Space",
    emoji: "💨",
    color: "blue",
    description:
      "You are creative, quick-thinking, and energetic when balanced. When imbalanced, you may experience anxiety, dry skin, poor sleep, and digestive issues.",
    treatments: ["Abhyanga (warm oil massage)", "Basti (medicated enema)", "Shirodhara", "Warm herbal teas"],
    tip: "Focus on grounding routines, warm foods, and regular sleep patterns.",
  },
  pitta: {
    name: "Pitta",
    element: "Fire & Water",
    emoji: "🔥",
    color: "red",
    description:
      "You are driven, intelligent, and strong-willed when balanced. When imbalanced, inflammation, skin rashes, acidity, and irritability can arise.",
    treatments: ["Shirodhara (cooling oil)", "Nasyam", "Pizhichil (oil bath)", "Cooling herbal formulas"],
    tip: "Avoid excess heat, spicy foods, and overworking. Cooling, calming practices are key.",
  },
  kapha: {
    name: "Kapha",
    element: "Earth & Water",
    emoji: "🌍",
    color: "green",
    description:
      "You are calm, nurturing, and steady when balanced. When imbalanced, weight gain, sluggishness, congestion, and depression can occur.",
    treatments: ["Udvartana (powder massage)", "Nasyam", "Kizhi", "Stimulating herbal formulas"],
    tip: "Embrace movement, variety, and lighter foods. Avoid excessive sleep and sedentary habits.",
  },
};

type DoshaKey = keyof typeof doshaResults;

export default function DoshaQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<DoshaKey[]>([]);
  const [result, setResult] = useState<DoshaKey | null>(null);

  const handleAnswer = (dosha: string) => {
    const newAnswers = [...answers, dosha as DoshaKey];
    if (currentStep < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate result
      const counts = newAnswers.reduce((acc, d) => {
        acc[d] = (acc[d] || 0) + 1;
        return acc;
      }, {} as Record<DoshaKey, number>);
      const winner = (Object.keys(counts) as DoshaKey[]).reduce((a, b) =>
        (counts[a] || 0) >= (counts[b] || 0) ? a : b
      );
      setResult(winner);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  const whatsappMsg = result
    ? encodeURIComponent(
        `Namaste! I completed the Dosha Quiz on Vaidyaraj Ayurveda website. My result is ${doshaResults[result].name} (${doshaResults[result].element}). I'd like to discuss treatment recommendations.`
      )
    : "";

  return (
    <section id="dosha-quiz" className="py-20 bg-gradient-to-br from-amber-50 to-green-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-10"
        >
          <span className="text-green-700 font-semibold text-sm uppercase tracking-widest">Personalized Healing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 mt-2 mb-4">
            Discover Your Dosha
          </h2>
          <p className="text-amber-800/70 text-lg">
            Answer 6 quick questions to reveal your Ayurvedic body type and receive personalized treatment recommendations.
          </p>
        </motion.div>

        {/* Quiz Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-amber-200 overflow-hidden">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: "easeOut" as const }}
                className="p-8 sm:p-10"
              >
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm text-amber-600 font-medium">
                    Question {currentStep + 1} of {questions.length}
                  </span>
                  <div className="flex gap-1.5">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 w-8 rounded-full transition-colors ${
                          i <= currentStep ? "bg-amber-600" : "bg-amber-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-amber-900 mb-6">
                  {questions[currentStep].question}
                </h3>

                <div className="space-y-3">
                  {questions[currentStep].options.map((opt) => (
                    <button
                      key={opt.dosha}
                      onClick={() => handleAnswer(opt.dosha)}
                      className="w-full text-left p-4 rounded-xl border-2 border-amber-200 hover:border-amber-500 hover:bg-amber-50 text-amber-800 font-medium transition-all duration-200"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" as const }}
                className="p-8 sm:p-10"
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-3">{doshaResults[result].emoji}</div>
                  <div className="text-sm font-semibold text-green-700 uppercase tracking-widest mb-1">Your Dosha</div>
                  <h3 className="text-3xl font-bold text-amber-900">{doshaResults[result].name}</h3>
                  <div className="text-amber-600 font-medium">{doshaResults[result].element}</div>
                </div>

                <p className="text-amber-800/80 text-center leading-relaxed mb-6">
                  {doshaResults[result].description}
                </p>

                <div className="bg-amber-50 rounded-2xl p-5 mb-6">
                  <h4 className="font-bold text-amber-900 mb-3">Recommended Treatments for You</h4>
                  <ul className="space-y-2">
                    {doshaResults[result].treatments.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-green-700 font-medium text-sm">
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 text-sm text-green-800">
                  <strong>Tip:</strong> {doshaResults[result].tip}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/919876543210?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full text-center transition-colors"
                  >
                    💬 Discuss Results on WhatsApp
                  </a>
                  <button
                    onClick={reset}
                    className="flex-1 border-2 border-amber-300 text-amber-800 hover:bg-amber-50 font-semibold py-3 px-6 rounded-full transition-colors"
                  >
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
