// src/components/SystemsHub.jsx
import { useState } from "react";
import { LayoutGrid, Orbit } from "lucide-react";
import SystemCard from "./SystemCard";
import OrbitHub from "./OrbitHub";

export default function SystemsHub({ apps, lang }) {
  const [view, setView] = useState("grid");

  return (
    <section className="relative py-24 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
              {lang === "ar" ? "الأنظمة المتاحة" : "Available Systems"}
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-xl">
              {lang === "ar"
                ? "اختر طريقة العرض المناسبة لك"
                : "Choose your preferred view mode"}
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setView("grid")}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold
                border transition
                ${
                  view === "grid"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10"
                }
              `}
            >
              <LayoutGrid size={16} />
              Grid
            </button>

            <button
              onClick={() => setView("orbit")}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold
                border transition
                ${
                  view === "orbit"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10"
                }
              `}
            >
              <Orbit size={16} />
              Orbit
            </button>
          </div>
        </div>

        {/* Views */}
        {view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {apps.map((app, i) => (
              <SystemCard key={app.key} app={app} lang={lang} index={i} />
            ))}
          </div>
        ) : (
          <OrbitHub apps={apps} lang={lang} />
        )}
      </div>
    </section>
  );
}
