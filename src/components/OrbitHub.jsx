// src/components/OrbitHub.jsx
import { useEffect, useRef, useState } from "react";

export default function OrbitHub({ apps, lang }) {
  const [angle, setAngle] = useState(0);
  const raf = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    const animate = () => {
      if (!paused.current) {
        setAngle((a) => a + 0.0023);
      }
      raf.current = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const radiusX = 420;
  const radiusY = 180;

  return (
    <section className="relative h-[640px] hidden lg:flex items-center justify-center orbit-perspective">
      <div className="orbit-center">

        {/* ==== SIMPLE CORE GLOW (بدون كارت) ==== */}
        <div className="orbit-core-dot" />

        {/* ==== ORBIT APPS ==== */}
        {apps.map((app, i) => {
          const t = angle + (i / apps.length) * Math.PI * 2;

          const x = Math.cos(t) * radiusX;
          const y = Math.sin(t) * radiusY;

          const depth = (Math.sin(t) + 1) / 2;
          const scale = 0.82 + depth * 0.3;
          const opacity = 0.45 + depth * 0.55;
          const blur = 5 - depth * 5;

          return (
            <a
              key={app.key}
              href={app.url || app.googlePlay}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => (paused.current = true)}
              onMouseLeave={() => (paused.current = false)}
              className="orbit-html-card"
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                opacity,
                filter: `blur(${blur}px)`,
                zIndex: Math.round(depth * 100),
              }}
            >
              <img src={app.logo} alt={app.en} />
              <h3>{lang === "ar" ? app.ar : app.en}</h3>
              <p>{lang === "ar" ? app.descAr : app.descEn}</p>

              <span className={`orbit-tag ${app.type}`}>
                {app.type === "mobile" ? "Mobile App" : "Web App"}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
