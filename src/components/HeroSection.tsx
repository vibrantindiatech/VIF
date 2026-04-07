import heroBg from "@/assets/hero-bg.jpg";
import { ChevronDown, Sparkles, Trophy, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface HeroSectionProps {
  onApply: () => void;
}

const useCountUp = (target: number, duration = 1800, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
};

const StatItem = ({ value, label, prefix = "", suffix = "" }: { value: number; label: string; prefix?: string; suffix?: string }) => {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(value, 1800, started);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ textAlign: "center", padding: "0 16px" }}>
      <p style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: 900, color: "#fbbf24", fontVariantNumeric: "tabular-nums", margin: 0 }}>
        {prefix}{count}{suffix}
      </p>
      <p style={{ fontSize: "clamp(9px, 1.8vw, 13px)", color: "rgba(255,255,255,0.45)", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700, marginTop: "4px" }}>{label}</p>
    </div>
  );
};

const HeroSection = ({ onApply }: HeroSectionProps) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section style={{ position: "relative", minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src={heroBg} alt="Awards stage" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.75)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.85) 100%)" }} />
      </div>

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 10, textAlign: "center",
        padding: isMobile ? "90px 20px 60px" : "140px 32px 100px",
        maxWidth: "1100px", margin: "0 auto", width: "100%",
        display: "flex", flexDirection: "column", alignItems: "center",
        boxSizing: "border-box",
      }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          padding: isMobile ? "8px 16px" : "10px 22px",
          borderRadius: "999px",
          border: "1.5px solid rgba(251,191,36,0.4)", background: "rgba(251,191,36,0.08)",
          backdropFilter: "blur(8px)", marginBottom: isMobile ? "20px" : "32px",
        }}>
          <Sparkles style={{ width: isMobile ? "13px" : "16px", height: isMobile ? "13px" : "16px", color: "#fbbf24" }} />
          <span style={{ color: "#fbbf24", fontSize: isMobile ? "10px" : "12px", fontWeight: 800, letterSpacing: "0.18em", textTransform: "uppercase" }}>
            Official Nominations Open 2026
          </span>
          <Sparkles style={{ width: isMobile ? "13px" : "16px", height: isMobile ? "13px" : "16px", color: "#fbbf24" }} />
        </div>

        {/* Heading */}
        <h1 style={{
          fontWeight: 900, color: "#ffffff",
          lineHeight: 1.05, letterSpacing: "-0.02em",
          margin: `0 0 ${isMobile ? "12px" : "16px"} 0`,
          fontSize: isMobile ? "clamp(38px, 11vw, 52px)" : "clamp(52px, 9vw, 110px)",
        }}>
          Vibrant India<br />
          <span style={{
            background: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 40%, #fde68a 65%, #f59e0b 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            filter: "drop-shadow(0 0 30px rgba(251,191,36,0.4))",
          }}>
            Awards 2026
          </span>
        </h1>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", margin: isMobile ? "14px 0" : "20px 0" }}>
          <div style={{ height: "1px", width: isMobile ? "40px" : "60px", background: "linear-gradient(to right, transparent, rgba(251,191,36,0.5))" }} />
          <Star style={{ width: "14px", height: "14px", color: "#fbbf24", fill: "#fbbf24", flexShrink: 0 }} />
          <div style={{ height: "1px", width: isMobile ? "40px" : "60px", background: "linear-gradient(to left, transparent, rgba(251,191,36,0.5))" }} />
        </div>

        {/* Subtitle */}
        <p style={{
          fontSize: isMobile ? "14px" : "clamp(16px, 2.5vw, 21px)",
          color: "rgba(255,255,255,0.72)", fontWeight: 300,
          marginBottom: isMobile ? "28px" : "44px",
          maxWidth: "580px", lineHeight: 1.6, letterSpacing: "0.02em",
        }}>
          Celebrating the visionaries and trailblazers shaping the future of global industry.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: "flex", flexDirection: isMobile ? "column" : "row",
          gap: "14px", width: "100%", maxWidth: isMobile ? "100%" : "480px",
          alignItems: "center",
        }}>
          <button onClick={onApply} style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
            width: "100%", padding: isMobile ? "15px 24px" : "18px 40px",
            borderRadius: "14px", fontWeight: 800,
            fontSize: isMobile ? "16px" : "18px", color: "#000",
            background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
            boxShadow: "0 8px 32px rgba(245,158,11,0.35)",
            border: "none", cursor: "pointer", transition: "all 0.25s ease",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          >
            <Trophy style={{ width: "18px", height: "18px" }} /> Apply Now
            <ChevronDown style={{ width: "18px", height: "18px", transform: "rotate(-90deg)" }} />
          </button>
          <a href="#selection" style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            width: "100%", padding: isMobile ? "15px 24px" : "18px 40px",
            borderRadius: "14px", fontWeight: 700,
            fontSize: isMobile ? "16px" : "18px", color: "rgba(255,255,255,0.9)",
            border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.04)",
            textDecoration: "none", backdropFilter: "blur(4px)", transition: "all 0.25s ease",
          }}>
            View Categories
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          flexWrap: "nowrap", marginTop: isMobile ? "32px" : "56px",
          paddingTop: isMobile ? "24px" : "40px",
          borderTop: "1px solid rgba(255,255,255,0.1)", width: "100%",
        }}>
          <StatItem value={500} label="Companies" suffix="+" />
          <div style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.12)", flexShrink: 0 }} />
          <StatItem value={50} label="Award Categories" suffix="+" />
          <div style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.12)", flexShrink: 0 }} />
          <StatItem value={1000} label="Fee Per Award" prefix="₹" />
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", opacity: 0.35, zIndex: 10 }}>
        <span style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.3em", textTransform: "uppercase", color: "white" }}>Scroll</span>
        <ChevronDown style={{ width: "14px", height: "14px", color: "white" }} />
      </div>

      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "100px", background: "linear-gradient(to top, #09090b, transparent)", zIndex: 5, pointerEvents: "none" }} />
    </section>
  );
};

export default HeroSection;
