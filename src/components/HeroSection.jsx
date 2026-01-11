// src/components/HeroSection.jsx
import { motion } from "framer-motion";

export default function HeroSection({ t }) {
  return (
    <section className="relative pt-32 md:pt-36 pb-20 md:pb-28 overflow-hidden">

      <div className="hero-fx" />
      <div className="hero-grid" />
      <div className="hero-stars" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hero-title"
        >
          {t.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="hero-subtitle max-w-2xl mx-auto"
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10"
        >
          <a
            href="#systems"
            className="
              inline-flex items-center gap-3
              px-8 py-4 rounded-2xl
              font-bold text-white text-lg
              bg-gradient-to-r from-indigo-600 to-cyan-500
              shadow-[0_20px_60px_rgba(59,130,246,.55)]
              hover:scale-[1.05]
              active:scale-[0.97]
              transition
            "
          >
            Explore Applications
          </a>
        </motion.div>
      </div>
    </section>
  );
}
