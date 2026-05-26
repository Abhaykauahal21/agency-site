"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CinematicTransition = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // INITIAL STATE
      gsap.set(".main-content", {
        clipPath: "circle(0% at 50% 50%)",
        willChange: "clip-path",
      });

      // SMOOTH TIMELINE
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          fastScrollEnd: true,
        },
      });

      // SMOOTH REVEAL
      tl.to(".main-content", {
        clipPath: "circle(160% at 50% 50%)",
        ease: "none",
        duration: 1,
      });

      // HIDE INTRO
      tl.to(
        ".intro-screen",
        {
          opacity: 0,
          pointerEvents: "none",
          duration: 0.15,
        },
        0.45
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#FDFDFD]"
    >

      {/* INTRO SCREEN */}
      <div className="intro-screen absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">

        {/* TITLE */}
        <div className="flex flex-col items-center">

          <h1
            className="text-[3rem] md:text-[7rem] font-black uppercase tracking-[-0.05em] text-black leading-none"
            style={{
              textShadow: `
                0px 1px 0px rgba(0,0,0,0.08),
                0px 2px 0px rgba(0,0,0,0.06),
                0px 20px 60px rgba(163,230,53,0.18)
              `,
            }}
          >
            Scroll To Explore
          </h1>

          {/* WIRES */}
          <div className="relative mt-10 w-[260px] md:w-[420px] h-[80px]">

            {/* LEFT WIRE */}
            <div className="absolute left-0 top-1/2 h-[2px] w-[42%] bg-gradient-to-r from-transparent to-lime-400" />

            {/* RIGHT WIRE */}
            <div className="absolute right-0 top-1/2 h-[2px] w-[42%] bg-gradient-to-l from-transparent to-lime-400" />

            {/* CENTER DOT */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

              <div className="relative w-5 h-5 md:w-7 md:h-7">

                {/* MAIN DOT */}
                <div className="absolute inset-0 rounded-full bg-lime-400 shadow-[0_0_40px_10px_rgba(163,230,53,0.9)]" />

                {/* GLOW */}
                <div className="absolute inset-[-25px] rounded-full bg-lime-300/50 blur-3xl" />
              </div>
            </div>
          </div>

          {/* SUBTEXT */}
          <p className="mt-8 text-xs md:text-sm uppercase tracking-[0.5em] text-black/40">
            Cinematic Experience
          </p>
        </div>
      </div>

      {/* MAIN PAGE */}
      <div
        className="main-content absolute inset-0 z-20 p-4 md:p-8"
        style={{
          willChange: "clip-path",
          transform: "translateZ(0)",
        }}
      >

        {/* MAIN BOX */}
        <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-[#F7F8F3] border border-black/5 shadow-[0_10px_60px_rgba(0,0,0,0.06)]">

          {/* BACKGROUND */}
          <div className="absolute inset-0 bg-[url('/city.png')] bg-cover bg-center opacity-[0.05]" />

          {/* HUGE LETTER */}
          <h1 className="absolute right-6 top-0 text-[18rem] md:text-[28rem] font-black text-black/[0.03] leading-none select-none">
            G
          </h1>

          {/* GREEN GLOW */}
          <div className="absolute left-[8%] top-[18%] w-[520px] h-[520px] rounded-full bg-lime-300/70 blur-3xl" />

          {/* CONTENT */}
          <div className="relative z-20 grid h-full grid-cols-1 lg:grid-cols-2 items-center px-6 md:px-16 pt-10">

            {/* LEFT SIDE */}
            <div className="relative flex items-center justify-center">

              {/* EXPERIENCE */}
              <div className="absolute left-0 top-8 hidden lg:block">
                <h2 className="text-6xl font-black text-black">
                  10+
                </h2>

                <p className="mt-2 text-sm uppercase tracking-[0.35em] text-black/60">
                  Years of Experience
                </p>
              </div>

              {/* CHARACTER */}
              <img
                src="/poster-img.png"
                alt="character"
                className="relative z-20 w-full max-w-[680px] object-contain"
              />

              {/* FLOAT TEXT */}
              <div className="absolute right-[5%] top-[28%] hidden lg:block rotate-[-6deg]">

                <p
                  className="text-[2.5rem] leading-[1.1] text-black"
                  style={{
                    fontFamily: "cursive",
                  }}
                >
                  Turning
                  <br />
                  Ideas into
                  <span className="font-bold text-lime-400">
                    {" "}Impact.
                  </span>
                </p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative z-20">

              {/* TOP */}
              <div className="mb-6 flex items-center gap-5">

                <span className="text-lg uppercase tracking-[0.6em] text-black">
                  We Are
                </span>

                <div className="h-[1px] flex-1 bg-black/20" />

                <div className="h-3 w-3 rounded-full bg-lime-400" />
              </div>

              {/* HEADING */}
              <div className="uppercase leading-[0.88]">

                <h1 className="text-[4rem] md:text-[7rem] font-black text-black">
                  Creative
                </h1>

                <h1 className="text-[4rem] md:text-[7rem] font-black text-lime-400">
                  Business
                </h1>

                <h1 className="text-[4rem] md:text-[7rem] font-black text-black">
                  Solution
                </h1>
              </div>

              {/* SUB */}
              <h2 className="mt-2 text-[2rem] md:text-[4rem] uppercase tracking-[0.35em] text-black font-light">
                Agency
              </h2>

              {/* DESC */}
              <p className="mt-8 max-w-[700px] text-lg leading-relaxed text-black/70">
                We craft digital experiences that help brands stand out,
                grow faster and achieve more.
              </p>

              {/* BUTTON */}
              <button className="mt-10 flex items-center overflow-hidden rounded-full bg-lime-400 shadow-xl transition-all duration-300 hover:scale-[1.02]">

                <span className="px-10 py-5 text-lg font-bold text-black">
                  CONTACT US
                </span>

                <div className="flex h-20 w-20 items-center justify-center bg-black text-3xl text-white">
                  ↗
                </div>
              </button>
            </div>
          </div>

          {/* SERVICES BAR */}
          <div className="absolute bottom-6 left-1/2 z-30 w-[96%] -translate-x-1/2 rounded-[36px] border border-black/5 bg-[#FCFCF8] px-8 py-7 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">

            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-8">

              {/* TITLE */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-black/60">
                  What We Do
                </p>

                <h2 className="mt-2 text-4xl font-black uppercase text-black">
                  Our Services
                </h2>
              </div>

              {/* ITEMS */}
              {[
                "Branding",
                "Digital",
                "Web Design",
                "Content",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border-l border-black/10 pl-6"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime-100 text-2xl">
                    ✦
                  </div>

                  <div>
                    <h3 className="font-bold text-black">
                      {item}
                    </h3>

                    <p className="text-sm text-black/50">
                      Creative Solution
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicTransition;