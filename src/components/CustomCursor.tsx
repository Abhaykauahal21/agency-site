"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    // We use matchMedia to only enable the custom cursor on non-touch devices
    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isDesktop) {
      cursor.style.display = "none";
      follower.style.display = "none";
      return;
    }

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    const xSet = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const ySet = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
    
    const xSetFollower = gsap.quickTo(follower, "x", { duration: 0.6, ease: "power3.out" });
    const ySetFollower = gsap.quickTo(follower, "y", { duration: 0.6, ease: "power3.out" });

    const moveCursor = (e: MouseEvent) => {
      xSet(e.clientX);
      ySet(e.clientY);
      xSetFollower(e.clientX);
      ySetFollower(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('.group') || window.getComputedStyle(target).cursor === 'pointer') {
        gsap.to(cursor, { scale: 2.5, backgroundColor: "#C1FA1A", duration: 0.2 });
        gsap.to(follower, { scale: 0, opacity: 0, duration: 0.2 });
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('.group') || window.getComputedStyle(target).cursor === 'pointer') {
        gsap.to(cursor, { scale: 1, backgroundColor: "#1D1F22", duration: 0.2 });
        gsap.to(follower, { scale: 1, opacity: 0.3, duration: 0.2 });
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9999]"
        style={{ backgroundColor: "#1D1F22" }}
      />
      <div 
        ref={followerRef} 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#1D1F22] pointer-events-none z-[9998]"
        style={{ opacity: 0.3 }}
      />
    </>
  );
}
