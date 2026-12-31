"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 19, suffix: "+", label: "Years of community service", tone: "impact-green", icon: "calendar" },
  { value: 12, suffix: "+", label: "Healthcare professionals", tone: "impact-green", icon: "professional" },
  { value: 10, suffix: "+", label: "Healthcare service areas", tone: "impact-green", icon: "care" },
  { value: 5, suffix: "+", label: "Communities reached", tone: "impact-blue", icon: "community" },
  { value: 100_000, suffix: "+", label: "Patients served", tone: "impact-blue", icon: "patients" },
] as const;

function ImpactIcon({ name }: { name: (typeof stats)[number]["icon"] }) {
  if (name === "calendar") return <svg aria-hidden="true" viewBox="0 0 72 72" className="impact-symbol"><rect x="14" y="15" width="38" height="36" rx="5"/><path d="M24 10v11m18-11v11M15 27h36M23 35h5m8 0h5m-18 8h5m8 0h5"/><circle cx="51" cy="50" r="13"/><path d="M51 42v8l5 3"/></svg>;
  if (name === "patients") return <svg aria-hidden="true" viewBox="0 0 72 72" className="impact-symbol"><circle cx="36" cy="18" r="8"/><circle cx="16" cy="28" r="6"/><circle cx="56" cy="28" r="6"/><path d="M21 52V40c0-8 6-13 15-13s15 5 15 13v12H21ZM5 51V40c0-6 4-10 10-10 3 0 6 1 8 4m44 17V40c0-6-4-10-10-10-3 0-6 1-8 4"/></svg>;
  if (name === "professional") return <svg aria-hidden="true" viewBox="0 0 72 72" className="impact-symbol"><circle cx="34" cy="18" r="8"/><path d="M18 55V42c0-9 6-15 16-15s16 6 16 15v13M25 35v8c0 7 4 12 9 12s9-5 9-12v-8M25 35c-4 0-6 3-6 6s2 6 6 6m18-12c4 0 6 3 6 6s-2 6-6 6"/><circle cx="53" cy="52" r="10"/><path d="M53 47v10m-5-5h10"/></svg>;
  if (name === "care") return <svg aria-hidden="true" viewBox="0 0 72 72" className="impact-symbol"><path d="M20 14v10c0 13 7 22 17 22s17-9 17-22V14M20 14c-5 0-8 4-8 9s3 9 8 9m34-18c5 0 8 4 8 9s-3 9-8 9"/><circle cx="20" cy="13" r="4"/><circle cx="54" cy="13" r="4"/><path d="M37 46v6c0 6 4 10 10 10h2"/><circle cx="57" cy="61" r="5"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 72 72" className="impact-symbol"><circle cx="36" cy="17" r="7"/><circle cx="16" cy="28" r="6"/><circle cx="56" cy="28" r="6"/><path d="M21 49V39c0-7 6-12 15-12s15 5 15 12m-46 9V39c0-6 4-10 10-10 3 0 5 1 7 3m34 16V39c0-6-4-10-10-10-3 0-5 1-7 3"/><path d="M36 60s-12-7-12-14c0-5 6-7 10-3l2 2 2-2c4-4 10-2 10 3 0 7-12 14-12 14Z"/></svg>;
}

export default function ImpactStats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setValues(stats.map(stat => stat.value));
        return;
      }
      const startTime = performance.now();
      const duration = 1600;
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(stats.map(stat => Math.round(stat.value * eased)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) start();
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          start();
          observer?.disconnect();
        }
      }, { threshold: 0.25 });
    }
    observer?.observe(section);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="impact-grid" ref={sectionRef}>
    {stats.map((stat, index) => <article className={stat.tone} key={stat.label}>
      <span className="impact-icon-circle"><ImpactIcon name={stat.icon} /></span>
      <span className="impact-divider" />
      <div><strong>{values[index].toLocaleString()}{stat.suffix}</strong><span>{stat.label}</span></div>
    </article>)}
  </div>;
}

export function ImpactSection({ withWave = true }: { withWave?: boolean }) {
  return <section className={`impact-section${withWave ? "" : " impact-section-flat"}`} aria-labelledby="impact-heading">
    <div className="wrap">
      <h2 className="screen-reader-only" id="impact-heading">Our impact in numbers</h2>
      <ImpactStats />
    </div>
    {withWave && <div className="impact-wave" aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path className="wave-green" d="M0 0C240 84 415 100 650 97C950 94 1140 28 1440 0V100H0Z"/><path className="wave-blue" d="M0 17C240 101 415 117 650 114C950 111 1140 45 1440 17V100H0Z"/></svg></div>}
  </section>;
}
