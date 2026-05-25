"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

/* Radial sunburst SVG — thin lime lines radiating from center */
function Sunburst({ size = 520 }: { size?: number }) {
  const spokes = 72;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2;

  const lines = Array.from({ length: spokes }, (_, i) => {
    const angle = (i * 360) / spokes;
    const rad = (angle * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy + r * Math.sin(rad);
    return { x1: cx, y1: cy, x2, y2 };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ position: "absolute", pointerEvents: "none" }}
      aria-hidden
    >
      {lines.map((l, i) => (
        <line
          key={i}
          x1={l.x1}
          y1={l.y1}
          x2={l.x2}
          y2={l.y2}
          stroke="#C1FA1A"
          strokeWidth="0.8"
          opacity="0.9"
        />
      ))}
      {/* Inner circle to create ring effect at center */}
      <circle cx={cx} cy={cy} r={18} fill="#FDFDFD" />
    </svg>
  );
}

/* Floating dot */
function Dot({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full hero-stagger"
      style={{ width: 6, height: 6, backgroundColor: "#1D1F22", ...style }}
    />
  );
}

/* Large lime dot (top right in the image) */
function LimeDot({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full hero-stagger"
      style={{ width: 22, height: 22, backgroundColor: "#C1FA1A", ...style }}
    />
  );
}

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero Scroll Compression & Sticky Behavior
      ScrollTrigger.create({
        trigger: container.current,
        start: "top top",
        end: "+=100%", // Pin for the height of the viewport
        pin: true,
        pinSpacing: false, // Ensures the next section overlaps
        animation: gsap.to(container.current, {
          scale: 0.96,
          borderRadius: "32px",
          y: "5vh", // Subtle downward movement
          ease: "none",
        }),
        scrub: true,
      });

      // Content moves slower for depth (Parallax)
      gsap.to(content.current, {
        y: "15vh",
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
      });

      // Initial load stagger animations (fade up + blur)
      gsap.from(".hero-stagger", {
        y: 60,
        opacity: 0,
        filter: "blur(12px)",
        stagger: 0.1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative w-full overflow-hidden origin-top"
      style={{ minHeight: "100vh", backgroundColor: "#FDFDFD", zIndex: 0 }}
      data-testid="section-hero"
    >
      <div ref={content} className="absolute inset-0 flex flex-col h-full w-full">
        {/* Vertical grid lines */}
        <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden>
          {[16.6, 33.3, 50, 66.6, 83.3].map((p) => (
            <div
              key={p}
              className="absolute top-0 bottom-0 w-px"
              style={{ left: `${p}%`, backgroundColor: "rgba(186,186,185,0.25)" }}
            />
          ))}
        </div>

        {/* Floating dots */}
        <Dot style={{ top: "22%", left: "8%" }} />
        <Dot style={{ top: "38%", right: "12%" }} />
        <Dot style={{ bottom: "28%", left: "14%" }} />
        <LimeDot style={{ top: "18%", right: "16%" }} />

        {/* Giant CREATIVE text — centered and seagreen */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden select-none pointer-events-none z-0"
          aria-hidden
        >
          <span
            className="font-black whitespace-nowrap hero-stagger"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(160px, 26vw, 540px)",
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
              color: "#C1FA1A",
              textAlign: "center",
              marginLeft: 0,
            }}
          >
            creative
          </span>
        </div>

        {/* Center content — sunburst + headline */}
        <div
          className="relative z-10 flex flex-col items-center justify-center flex-1"
          style={{ paddingTop: "72px" /* navbar height */ }}
        >
          {/* Sunburst */}
          <div className="relative flex items-center justify-center hero-stagger" style={{ width: 520, height: 520 }}>
            <Sunburst size={520} />

            {/* Headline on top of sunburst */}
            <div className="absolute inset-0 flex items-center justify-center px-8">
              <h1
                className="text-center font-black leading-[0.95] whitespace-nowrap"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(36px, 5.5vw, 88px)",
                  letterSpacing: "-0.035em",
                  color: "#1D1F22",
                }}
              >
                <span className="block hero-stagger">We&apos;re a creative</span>
                <span className="block hero-stagger">digital agency</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Bottom stat bar */}
        <div
          className="relative z-10 border-t hero-stagger"
          style={{ borderColor: "#E3E7D5", marginTop: "auto" }}
        >
          <div className="flex items-center justify-between px-8 py-4">
            <StatItem icon="●" label="Full service web design agency" />
            <Divider />
            <StatItem icon="📍" label="Located at Agra" />
            <Divider />
            <StatItem icon="♥" label="Award winning agency" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span style={{ fontSize: 12, color: "#C1FA1A" }}>{icon}</span>
      <span
        className="text-[11px] font-semibold uppercase tracking-widest"
        style={{ color: "#1D1F22", fontFamily: "var(--font-body)" }}
      >
        {label}
      </span>
    </div>
  );
}

function Divider() {
  return (
    <div
      className="flex-1 h-px mx-6"
      style={{ backgroundColor: "#BABAB9" }}
    />
  );
}
