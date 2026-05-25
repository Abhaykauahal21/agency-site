"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll while loading by hiding overflow on body
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        document.body.style.overflow = "";
      }
    });

    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: function () {
        const el = document.getElementById("loader-percent");
        if (el) el.innerText = Math.round(counter.val) + "%";
      }
    })
    .to(".loader-content", {
      opacity: 0,
      duration: 0.3
    })
    .to(".loader-panel", {
      height: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.inOut",
      transformOrigin: "top"
    }, "-=0.1");

  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex">
      {/* 4 dark panels sliding up */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className="loader-panel flex-1 h-full bg-[#1D1F22]" />
      ))}
      <div className="loader-content absolute inset-0 flex items-center justify-center pointer-events-none">
        <span 
          id="loader-percent" 
          className="font-black text-6xl md:text-8xl" 
          style={{ fontFamily: "var(--font-heading)", color: "#C1FA1A" }}
        >
          0%
        </span>
      </div>
    </div>
  );
}
