import { useState } from "react";
import { Globe, Smartphone, Layers } from "lucide-react";
import SystemCard from "../components/SystemCard";

const TABS = [
  { key: "all", icon: Layers },
  { key: "web", icon: Globe },
  { key: "mobile", icon: Smartphone },
];

export default function SystemsSection({ apps, lang }) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredApps =
    activeTab === "all"
      ? apps
      : apps.filter((a) => a.type === activeTab);

  return (
    <section
      id="systems"
      className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-24"
    >
      {/* ================= HEADER ================= */}
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
          {lang === "ar" ? "الأنظمة والتطبيقات" : "Systems & Applications"}
        </h2>

        <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          {lang === "ar"
            ? "اختر نوع التطبيق الذي تريده لإدارة عملك"
            : "Choose the application type that fits your workflow"}
        </p>
      </div>

      {/* ================= FILTER TABS ================= */}
      <div className="flex justify-center mb-16">
        <div
          className="
            inline-flex gap-2 p-2 rounded-2xl
            bg-white/70 dark:bg-slate-900/60
            backdrop-blur-xl
            border border-slate-200/70 dark:border-white/10
            shadow-lg
          "
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  flex items-center gap-2
                  px-5 py-2.5 rounded-xl
                  text-sm font-bold
                  transition-all
                  ${
                    active
                      ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-white/5"
                  }
                `}
              >
                <Icon size={16} />
                {tab.key === "all" &&
                  (lang === "ar" ? "الكل" : "All")}
                {tab.key === "web" &&
                  (lang === "ar" ? "تطبيقات ويب" : "Web Apps")}
                {tab.key === "mobile" &&
                  (lang === "ar" ? "تطبيقات موبايل" : "Mobile Apps")}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= GRID ================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredApps.map((app, i) => (
          <SystemCard
            key={app.key}
            app={app}
            lang={lang}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
