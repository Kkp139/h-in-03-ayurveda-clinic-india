"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const packages = [
  "General Consultation",
  "7-Day Rejuvenation Package",
  "14-Day Deep Cleanse Package",
  "21-Day Complete Healing Package",
  "Individual Treatment Session",
  "Online / Teleconsultation",
];

const sources = [
  "Google Search",
  "Friend / Family Referral",
  "Social Media (Instagram / Facebook)",
  "YouTube",
  "Doctor Referral",
  "Other",
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    country: "India",
    concern: "",
    package: "",
    dates: "",
    source: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const msg = `Namaste! I'd like to book a consultation at Vaidyaraj Ayurveda.

Name: ${formData.name}
Phone: ${formData.phone}
Country: ${formData.country}
Health Concern: ${formData.concern}
Preferred Package: ${formData.package}
Preferred Dates: ${formData.dates}
Heard about you via: ${formData.source}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-amber-800 to-amber-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="text-center mb-10"
        >
          <span className="text-amber-300 font-semibold text-sm uppercase tracking-widest">Begin Your Healing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
            Book Your Consultation
          </h2>
          <p className="text-amber-200/80 text-lg">
            Take the first step. Dr. Ramesh will personally review your enquiry and respond within 24 hours.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-10 text-center"
          >
            <div className="text-6xl mb-4">🙏</div>
            <h3 className="text-2xl font-bold text-amber-900 mb-2">Namaste! We&apos;ve Received Your Enquiry</h3>
            <p className="text-amber-800/70 mb-6">
              Dr. Ramesh will personally review your details and our team will contact you within 24 hours. For immediate response, please WhatsApp us.
            </p>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent("Namaste! I just submitted an enquiry on your website. Please confirm receipt.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              💬 Confirm via WhatsApp
            </a>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl"
          >
            {/* WhatsApp primary CTA */}
            <div className="mb-6 bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
              <p className="text-green-800 text-sm font-medium mb-3">
                For fastest response (usually within 1 hour), contact us on WhatsApp:
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-full transition-colors text-sm"
              >
                💬 WhatsApp: +91 98765 43210
              </a>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-amber-200" />
              <span className="text-amber-600 text-sm font-medium">or fill the form below</span>
              <div className="flex-1 h-px bg-amber-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-1">Full Name *</label>
                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 placeholder:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-1">Phone / WhatsApp *</label>
                  <input
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 or international"
                    className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 placeholder:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">Country</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                >
                  <option>India</option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>Australia</option>
                  <option>UAE / Dubai</option>
                  <option>Canada</option>
                  <option>New Zealand</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">Health Concern / Condition *</label>
                <textarea
                  name="concern"
                  required
                  value={formData.concern}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Briefly describe your health concern or what you'd like to heal..."
                  className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 placeholder:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-1">Preferred Package</label>
                  <select
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                  >
                    <option value="">Select package...</option>
                    {packages.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-amber-900 mb-1">Preferred Dates</label>
                  <input
                    name="dates"
                    type="text"
                    value={formData.dates}
                    onChange={handleChange}
                    placeholder="e.g. July 15–30, 2025"
                    className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 placeholder:text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">How did you hear about us?</label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full border border-amber-300 rounded-xl px-4 py-2.5 text-amber-900 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-amber-50 text-sm"
                >
                  <option value="">Select...</option>
                  {sources.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2"
                >
                  💬 Send via WhatsApp
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-6 rounded-full transition-colors"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
