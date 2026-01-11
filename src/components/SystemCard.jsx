// src/components/SystemCard.jsx
import { motion } from "framer-motion";
import { ExternalLink, Smartphone } from "lucide-react";
import { useOnceInView } from "../hooks/useOnceInView";

const STATUS_MAP = {
  online: {
    labelAr: "متاح",
    labelEn: "Online",
    color: "bg-emerald-500",
  },
  maintenance: {
    labelAr: "صيانة",
    labelEn: "Maintenance",
    color: "bg-amber-500",
  },
  offline: {
    labelAr: "غير متاح",
    labelEn: "Offline",
    color: "bg-red-500",
  },
};

export default function SystemCard({ app, lang, index }) {
  const status = STATUS_MAP[app.status || "online"];
  const [ref, visible] = useOnceInView();
  const isMobile = app.type === "mobile";

  const handleOpen = () => {
    if (!isMobile && app.url) {
      window.open(app.url, "_blank");
    }
  };

  return (
    <motion.div
      ref={ref}
      role={!isMobile ? "button" : undefined}
      tabIndex={!isMobile ? 0 : undefined}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !isMobile) {
          e.preventDefault();
          handleOpen();
        }
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      whileHover={{ y: -12, scale: 1.03 }}
      className="
        relative rounded-3xl
        bg-white/70 dark:bg-slate-900/60
        backdrop-blur-xl
        border border-slate-200/70 dark:border-white/10
        shadow-xl
        p-8
        transition
        group
        overflow-hidden
        cursor-pointer
        focus:outline-none
        focus:ring-2 focus:ring-indigo-500/60
      "
    >
      {/* Status */}
      <div
        className={`absolute top-4 ${
          lang === "ar" ? "left-4" : "right-4"
        } flex items-center gap-2 text-white text-xs font-bold px-3 py-1 rounded-full ${status.color}`}
      >
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        {lang === "ar" ? status.labelAr : status.labelEn}
      </div>

      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 grid place-items-center shadow-lg mb-6">
        <img src={app.logo} alt={app.en} className="w-9 h-9 object-contain" />
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
        {lang === "ar" ? app.ar : app.en}
      </h3>

      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {lang === "ar" ? app.descAr : app.descEn}
      </p>

      {/* Actions */}
      <div
        className="mt-6 flex flex-wrap gap-4"
        onClick={(e) => e.stopPropagation()} // 👈 يمنع فتح الكارت
      >
        {!isMobile && (
          <span className="flex items-center gap-2 text-indigo-600 dark:text-cyan-400 font-semibold text-sm">
            <ExternalLink size={16} />
            {lang === "ar" ? "فتح النظام" : "Open system"}
          </span>
        )}

        {isMobile && (
          <>
            <a
              href={app.googlePlay}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-emerald-600 font-semibold text-sm"
            >
              <Smartphone size={16} />
              Google Play
            </a>

            <a
              href={app.appStore}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold text-sm"
            >
              <Smartphone size={16} />
              App Store
            </a>
          </>
        )}
      </div>
    </motion.div>
  );
}
