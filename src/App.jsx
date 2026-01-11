// src/App.jsx
import { useEffect, useState } from "react";
import { Globe, Smartphone, Layers } from "lucide-react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SystemsHub from "./components/SystemsHub";
import { useLang } from "./context/LangContext";
import { content } from "./data/content";
import { apps } from "./data/apps";

export default function App() {
  const { lang } = useLang();
  const t = content[lang];

  const [activeTab, setActiveTab] = useState("all");

  const filteredApps =
    activeTab === "all"
      ? apps
      : apps.filter((app) => app.type === activeTab);

  useEffect(() => {
    if (window.innerWidth < 768) return;

    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty("--mx", `${x}%`);
      document.documentElement.style.setProperty("--my", `${y}%`);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500 relative overflow-hidden">
      <Navbar t={t} />
      <HeroSection t={t} />

      {/* ================= FILTER TABS (هنا بس 👇) ================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 mt-20">
        <div className="flex justify-center mb-14">
          <div
            className="
              inline-flex gap-2 p-2 rounded-2xl
              bg-white/70 dark:bg-slate-900/60
              backdrop-blur-xl
              border border-slate-200/70 dark:border-white/10
              shadow-lg
            "
          >
            <TabButton
              active={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              icon={Layers}
              label={lang === "ar" ? "الكل" : "All"}
            />

            <TabButton
              active={activeTab === "web"}
              onClick={() => setActiveTab("web")}
              icon={Globe}
              label={lang === "ar" ? "تطبيقات ويب" : "Web Apps"}
            />

            <TabButton
              active={activeTab === "mobile"}
              onClick={() => setActiveTab("mobile")}
              icon={Smartphone}
              label={lang === "ar" ? "تطبيقات موبايل" : "Mobile Apps"}
            />
          </div>
        </div>
      </section>

      {/* ================= SYSTEMS (زي ما هي) ================= */}
      <SystemsHub apps={filteredApps} lang={lang} />
    </div>
  );
}

/* ================= TAB BUTTON ================= */
function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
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
      {label}
    </button>
  );
}
