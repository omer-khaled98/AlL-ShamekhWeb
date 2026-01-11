import { motion } from "framer-motion";
import { ChevronDown, Languages, Moon, Sun } from "lucide-react";
import { useLang } from "../context/LangContext";
import { useTheme } from "../context/ThemeContext";
import logo from "../assets/logo-main.png";

export default function Navbar({ t }) {
  const { lang, setLang } = useLang();
  const { dark, setDark } = useTheme();

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="
        fixed top-0 left-0 right-0 z-50
        bg-white/70 dark:bg-slate-950/40
        backdrop-blur-xl
        border-b border-slate-200/60 dark:border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">

        {/* Logo + Brand */}
        <div className="flex items-center gap-4">
          <div
            className="
              w-14 h-14 rounded-2xl
              bg-white dark:bg-slate-900
              border border-slate-200 dark:border-white/10
              shadow-md
              grid place-items-center
            "
          >
            <img
              src={logo}
              alt="logo"
              className="w-9 h-9 object-contain"
            />
          </div>

          <div className="leading-tight">
            <div className="font-extrabold text-lg text-slate-900 dark:text-white">
              {t.brand}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Portal
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Language */}
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="
              h-10 px-3 rounded-xl
              border border-slate-200 dark:border-white/10
              bg-white dark:bg-slate-900
              text-slate-700 dark:text-slate-200
              hover:bg-slate-50 dark:hover:bg-slate-800
              transition
              flex items-center gap-2
            "
          >
            <Languages size={16} />
            <span className="text-sm font-semibold">
              {lang.toUpperCase()}
            </span>
            <ChevronDown size={16} className="opacity-60" />
          </button>

          {/* Theme */}
          <button
            onClick={() => setDark(!dark)}
            className="
              h-10 w-10 rounded-xl
              bg-gradient-to-br from-indigo-600 to-cyan-500
              text-white
              shadow-lg
              grid place-items-center
              hover:scale-[1.05]
              active:scale-[0.95]
              transition
            "
            aria-label="toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
