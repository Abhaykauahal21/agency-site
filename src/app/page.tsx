      "use client";

      import Image from "next/image";
      import Navbar from "@/components/Navbar";
      import HeroSection from "@/components/HeroSection";
      import { ArrowUpRight, Star } from "lucide-react";
      import { useEffect, useRef } from "react";
      import { MagneticText } from "@/components/ui/morphing-cursor";
      import CinematicTransition from "@/components/CinematicTransition";
      import gsap from "gsap";
      import ScrollTrigger from "gsap/ScrollTrigger";

      const projects = [
        { title: "Suupliment Store", category: "Branding" },
        { title: "Design Work", category: "Photography" },
        { title: "Herbal beauty", category: "Application" },
        { title: "Shape identity", category: "Photography" },
        { title: "Horizon show", category: "Branding" },
        { title: "Studio Pro", category: "Event" },
        { title: "Ficfive studio", category: "Photography" },
        { title: "Forbes above", category: "Branding" },
      ];

      const awards = [
        { name: "Awwwards", year: "2023", award: "Site of the Day" },
        { name: "CSS Design Awards", year: "2023", award: "UI Design" },
        { name: "Awwwards", year: "2022", award: "Honorable Mention" },
        { name: "Colorlib", year: "2022", award: "Automedia" },
        { name: "ThemeForest", year: "2022", award: "Top Seller" },
      ];

      const blogs = [
        {
          date: "MARCH · 09 · 2022",
          title: "The 5 most influential factors for personal exploration",
          image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=280&fit=crop&auto=format&q=80",
        },
        {
          date: "OCTOBER · 12 · 2022",
          title: "Everything you need to know — don't miss for 2023",
          image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=280&fit=crop&auto=format&q=80",
        },
        {
          date: "FEBRUARY · 19 · 2023",
          title: "We built the best tools in moments that define our clarity",
          image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=280&fit=crop&auto=format&q=80",
        },
        {
          date: "MARCH · 01 · 2023",
          title: "Find a pipeline that effortlessly attracts and screens talent",
          image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=280&fit=crop&auto=format&q=80",
        },
      ];

      const clients = ["Walmart", "NETFLIX", "linkedin", "YAHOO!", "amazon"];

      const projectBgs = [
        "bg-[#E3E7D5]",
        "bg-[#BABAB9]/30",
        "bg-[#E3E7D5]",
        "bg-[#1D1F22]",
        "bg-[#BABAB9]/40",
        "bg-[#E3E7D5]",
        "bg-[#1D1F22]",
        "bg-[#BABAB9]/30",
      ];

      const projectTextDark = [false, false, false, true, false, false, true, false];

      function Reveal({ children, className = "", delay = 0, style }: { children: React.ReactNode; className?: string; delay?: number; style?: React.CSSProperties }) {
        const ref = useRef<HTMLDivElement>(null);
        useEffect(() => {
          const el = ref.current;
          if (!el) return;
          
          gsap.fromTo(el, 
            { opacity: 0, y: 40, filter: "blur(8px)" },
            {
              opacity: 1, 
              y: 0, 
              filter: "blur(0px)",
              duration: 1.2,
              ease: "power3.out",
              delay: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }, [delay]);

        return (
          <div ref={ref} className={className} style={{ willChange: "opacity, transform, filter", ...style }}>
            {children}
          </div>
        );
      }

      function ProjectCard({ title, category, img }: { title: string; category: string; img: string }) {
        return (
          <Reveal>
            <div className="group cursor-pointer" data-testid={`card-project-${title}`}>
              {/* Image container — light gray bg, rounded, grayscale */}
              <div
                className="overflow-hidden rounded-xl mb-3 relative"
                style={{ backgroundColor: "#EBEBEB", aspectRatio: "4/3.2" }}
              >
                <img
                  src={img}
                  alt={title}
                  className="absolute w-full h-[120%] object-cover group-hover:scale-105 transition-transform duration-500 parallax-img"
                  style={{ top: "-10%" }}
                />
              </div>
              {/* Caption: Title — Category */}
              <div className="flex items-baseline gap-2 px-1">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "#1D1F22", fontFamily: "var(--font-heading)" }}
                >
                  {title}
                </span>
                <span style={{ color: "#BABAB9", fontSize: "13px" }}>—</span>
                <span
                  className="text-sm"
                  style={{ color: "#BABAB9", fontFamily: "var(--font-body)" }}
                >
                  {category}
                </span>
              </div>
            </div>
          </Reveal>
        );
      }

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const ctx = gsap.context(() => {

    // ───────────────── PARALLAX IMAGES ─────────────────
    gsap.utils.toArray(".parallax-img").forEach((img: any) => {

      gsap.to(img, {
        yPercent: 15,
        ease: "none",

        scrollTrigger: {
          trigger: img.closest(".group"),

          start: "top bottom",

          end: "bottom top",

          scrub: true,
        },
      });
    });

    // ───────────────── PARALLAX TEXT ─────────────────
    gsap.utils.toArray(".parallax-text").forEach((txt: any) => {

      gsap.to(txt, {
        yPercent: -20,
        ease: "none",

        scrollTrigger: {
          trigger: txt.parentElement,

          start: "top bottom",

          end: "bottom top",

          scrub: true,
        },
      });
    });

    // ───────────────── BLOG HORIZONTAL SCROLL ─────────────────
    const blogTrack = document.querySelector(".blogs-track");

    if (blogTrack) {

      const totalScroll =
        (blogTrack as HTMLElement).scrollWidth - window.innerWidth;

      gsap.to(blogTrack, {

        x: -totalScroll,

        ease: "none",

        scrollTrigger: {

          trigger: "#blog",

          start: "top+=300 top",

          end: `+=${totalScroll}`,

          scrub: 1,

          pin: true,

          anticipatePin: 1,

          invalidateOnRefresh: true,
        },
      });
    }

  }, mainRef);

  return () => ctx.revert();

}, []);



  return (
    <main ref={mainRef} style={{ backgroundColor: "#FDFDFD", color: "#1D1F22" }} className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />

      {/* ── ABOUT ── */}
      <section id="about" className="relative overflow-hidden" style={{ backgroundColor: "#FDFDFD" }} data-testid="section-about">

                {/* TOP HALF — full-bleed photo left, content right */}
                <div className="flex flex-col md:flex-row" style={{ minHeight: "560px" }}>

                  {/* FOUNDER text — section-level, 75vw wide, just above model's head */}
                  <div
                    className="absolute select-none pointer-events-none parallax-text"
                    aria-hidden
                    style={{left: 50, width: "75vw", zIndex: 2 }}
                  >
                    <span
                      className="block font-black leading-none"
                      style={{
                        fontFamily: "var(--font-heading)",      
                        fontSize: "clamp(56px, 9vw, 120px)",
                        letterSpacing: "-0.04em",
                        color: "#1D1F22",
                        opacity: 0.12,
                        whiteSpace: "nowrap",
                      }}
                    >
                      FOUNDER
                    </span>
                  </div>

                  {/* Photo — bleeds to left edge, no padding, no rounding */}
                  <Reveal className="w-full md:w-[42%] flex-shrink-0" style={{ position: "relative", zIndex: 1 }}>
                    <div className="relative w-full h-full overflow-hidden" style={{ minHeight: "480px", backgroundColor: "#f0f0ee" }}>

                      {/* Image — mix-blend-mode:multiply lets the FOUNDER text bleed through */}
                      <Image
                        src="/about-person.png"
                        alt="Founder"
                        width={640}
                        height={700}
                        className="relative w-full h-full object-cover"
                        style={{
                          filter: "grayscale(100%) contrast(1.1)",
                          display: "block",
                          objectPosition: "50% 18%",
                          mixBlendMode: "multiply",
                          zIndex: 1,
                        }}
                      />
                    </div>
                  </Reveal>

                  {/* Right content */}
                  <div className="relative flex-1 flex flex-col justify-center px-10 md:px-16 py-16 overflow-hidden">

                    {/* Vertical grid lines inside right panel */}
                    {[33, 66].map((p) => (
                      <div
                        key={p}
                        className="absolute top-0 bottom-0 w-px pointer-events-none"
                        style={{ left: `${p}%`, backgroundColor: "rgba(186,186,185,0.2)" }}
                      />
                    ))}

                    <Reveal delay={80}>
                      <div className="mb-6">
          <MagneticText
            text="UNIQUE"
            hoverText="EXPERIENCES"
            className="mb-4"
          />

          <h2
            className="font-black leading-[0.92]"
            style={{
              fontSize: "clamp(32px, 4.2vw, 58px)",
              letterSpacing: "-0.045em",
              fontFamily: "var(--font-heading)",
              color: "#1D1F22",
              maxWidth: "520px",
            }}
          >
            We create
            <br />
            digital experiences.
          </h2>
        </div>

                      <p
                        className="text-sm leading-relaxed mb-8"
                        style={{ color: "#6C6F67", maxWidth: "380px", fontFamily: "var(--font-body)" }}
                      >
                        We are excited for our work and how it positively impacts clients.
                        With over{" "}
                        <strong
                          className="underline underline-offset-2"
                          style={{ color: "#1D1F22", textDecorationColor: "#1D1F22" }}
                        >
                          2 years of experience
                        </strong>{" "}
                        we have been constantly providing excellent web solutions which is
                        best in-class experience for our clients. We mainly focus on clients
                        and their requirements.
                      </p>

                      <a
                        href="#agency"
                        className="inline-flex items-center gap-2 text-xs font-bold px-5 py-2.5 rounded-full transition-all hover:opacity-80"
                        style={{
                          backgroundColor: "#C1FA1A",
                          color: "#1D1F22",
                          fontFamily: "var(--font-body)",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                        data-testid="button-about-agency"
                      >
                        About Agency
                      </a>
                    </Reveal>

                    {/* Solid lime "abou" cropped at bottom-right */}
                    <div
                      className="absolute bottom-0 right-0 overflow-hidden pointer-events-none select-none leading-none"
                      aria-hidden
                      style={{ lineHeight: 0.82 }}
                    >
                      <span
                        className="font-black block"
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "clamp(100px, 14vw, 190px)",
                          letterSpacing: "-0.06em",
                          color: "#C1FA1A",
                          marginRight: "-0.15em",
                          marginBottom: "-0.12em",
                        }}
                      >
                        about
                      </span>
                    </div>
                  </div>
                </div>

                {/* BOTTOM — three service columns with big muted numbers */}
                <div
                  className="border-t grid grid-cols-1 sm:grid-cols-3"
                  style={{ borderColor: "#E3E7D5" }}
                >
                  {[
                    { num: "01", title: "Web design", desc: "We create compelling web designs, which are the right-fit for your target groups." },
                    { num: "02", title: "Web development", desc: "We create compelling web designs, which are the right-fit for your target groups." },
                    { num: "03", title: "eCommerce solutions", desc: "We create compelling web designs, which are the right-fit for your target groups." },
                  ].map((s, i) => (
                    <Reveal key={s.num} delay={i * 60}>
                      <div
                        className="relative px-10 pt-6 pb-10 group cursor-pointer hover:bg-[#F7F8F3] transition-colors"
                        style={{ borderRight: i < 2 ? "1px solid #a8d017" : undefined }}
                        data-testid={`card-service-${i}`}
                      >
                        {/* Big ghosted number */}
                        <div
                          className="font-black mb-4 leading-none select-none"
                          style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "clamp(52px, 6vw, 80px)",
                            color: "transparent",
                            WebkitTextStroke: "1.5px #C1FA1A",
                            letterSpacing: "-0.04em",
                            opacity: 0.5,
                          }}
                        >
                          {s.num}
                        </div>
                        <h3
                          className="font-bold mb-3"
                          style={{ fontSize: "15px", color: "#1D1F22", fontFamily: "var(--font-heading)" }}
                        >
                          {s.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "#6C6F67", maxWidth: "260px", fontFamily: "var(--font-body)" }}
                        >
                          {s.desc}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
      </section>

      {/* ── CINEMATIC TRANSITION ── */}
      <CinematicTransition />

      {/* ── PROJECTS ── */}
      <section id="projects" className="relative overflow-hidden pt-10 pb-20" style={{ backgroundColor: "#FDFDFD" }} data-testid="section-projects">

              {/* Vertical grid lines */}
              <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
                {[20, 40, 60, 80].map((p) => (
                  <div key={p} className="absolute top-0 bottom-0 w-px" style={{ left: `${p}%`, backgroundColor: "rgba(186,186,185,0.2)" }} />
                ))}
              </div>

              {/* HEADER ROW — solid lime "projects" + circular badge + explore button */}
              <div className="relative flex items-start justify-between overflow-hidden">
                {/* Solid lime giant text — bleeds left */}
                <div className="overflow-hidden select-none pointer-events-none flex-1" aria-hidden>
                  <span
                    className="font-black block"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "clamp(110px, 18vw, 240px)",
                      lineHeight: 0.9,
                      letterSpacing: "-0.04em",
                      color: "#C1FA1A",
                      marginLeft: "-0.05em",
                    }}
                  >
                    projects
                  </span>
                </div>

                {/* Right side: circular badge + explore button */}

                <div className="flex-shrink-0 flex flex-col items-end gap-4 pt-3 pr-8 md:pr-14">
        
        {/* Revolving Circular Badge */}
            <div className="relative w-[110px] h-[110px]">
              <svg
                viewBox="0 0 110 110"
                width="110"
                height="110"
                className="animate-spin-slow"
              >
                <circle cx="55" cy="55" r="50" fill="#1D1F22" />

                {/* Curved text */}
                <defs>
                  <path
                    id="circle-path"
                    d="M 55,55 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  />
                </defs>

                <text
                  style={{
                    fontSize: "7.5px",
                    fontFamily: "var(--font-body)",
                    fill: "#FDFDFD",
                    letterSpacing: "2.2px",
                    fontWeight: 600,
                  }}
                >
                  <textPath href="#circle-path">
                    BASED ON LONDON · FULL SERVICE CREATIVE WEB DESIGN
                  </textPath>
                </text>
              </svg>

              {/* Center Heart (Static) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  style={{
                    fontSize: "18px",
                    color: "#C1FA1A",
                  }}
                >
                  ♥
                </span>
              </div>
            </div>

        {/* Explore button */}
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold px-5 py-2.5 rounded-full hover:opacity-80 transition-opacity"
          style={{
            backgroundColor: "#C1FA1A",
            color: "#1D1F22",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
          data-testid="button-explore-projects"
        >
          Explore Projects
        </a>
      </div>  
              
              </div>  

              {/* STAGGERED 4-COL PROJECT GRID */}
              <div className="px-6 md:px-12 mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-0">

                  {/* Column 1 — offset down */}
                  <div className="flex flex-col gap-8" style={{ paddingTop: "72px" }}>
                    {[
                      {
    title: "Goal Tracker AI",
    category: "SaaS Platform",
    img: "/goaltracker.png",
  },
                      {
    title: "Timely Automotive",
    category: "Luxury Garage",
    img: "/timely.png",
  },
                    ].map((p) => (
                      <ProjectCard key={p.title} {...p} />
                    ))}
                  </div>

                  {/* Column 2 — starts at top */}
                  <div className="flex flex-col gap-8">
                    {[
                      {
    title: "Rejouice",
    category: "Creative UI",
    img: "/rejouice.png",
  },
  {
    title: "Suppliment Store",
    category: "Ecommerce",
    img: "/ecommerce.png",
  },
                    ].map((p) => (
                      <ProjectCard key={p.title} {...p} />
                    ))}
                  </div>

                  {/* Column 3 — offset down slightly */}
                  <div className="flex flex-col gap-8" style={{ paddingTop: "36px" }}>
                    {[
                      {
    title: "QuickServe Food App",
    category: "Mobile UI/UX",
    img: "/quickserve.png",
  },
  {
    title: "Tod AI Learning",
    category: "EdTech Platform",
    img: "/todai.png",
  },
                    ].map((p) => (
                      <ProjectCard key={p.title} {...p} />
                    ))}
                  </div>

                  {/* Column 4 — starts at top */}
                  <div className="flex flex-col gap-8">
                    {[
                      {
    title: "LoanFlow Dashboard",
    category: "FinTech System",
    img: "/loanflow.png",
  },
                      {
  title: "Elite Car Rental",
  category: "Luxury Automotive",
  img: "/car-rental.png",
}
                    ].map((p) => (
                      <ProjectCard key={p.title} {...p} />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ── AWARDS ── */}
            
            <section id="awards" className="py-24 relative overflow-hidden" style={{ backgroundColor: "#0A0A0A" }} data-testid="section-awards">
              {/* Giant ghosted "awards" — light stroke on black */}
              <div className="overflow-hidden pointer-events-none select-none mb-2 parallax-text" aria-hidden>
                <span
                  className="font-black block"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(100px, 17vw, 240px)",
                    lineHeight: 0.88,
                    letterSpacing: "-0.04em",
                    color: "#FDFDFD",
                    WebkitTextStroke: "1.5px rgba(255,255,255,0.07)",
                    marginLeft: "-0.05em",  
                
                  }}
                >
                  awards
                </span>
              </div>
              

              <div className="px-8 md:px-16 max-w-7xl mx-auto -mt-12">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                  <Reveal>
                    <span className="section-label block mb-5" style={{ color: "rgba(255,255,255,0.35)" }}>Recognition</span>
                    <h2
                      className="font-black mb-8"
                      style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-0.03em", fontFamily: "var(--font-heading)", color: "#FDFDFD" }}
                    >
                      Honorable<br />awards
                    </h2>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105"
                      style={{ backgroundColor: "#C1FA1A", color: "#1D1F22", fontFamily: "var(--font-body)" }}
                      data-testid="button-awards-cta"
                    >
                      Start a project
                    </a>
                  </Reveal>

                  <Reveal delay={100}>
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                      {awards.map((award, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between py-4 group cursor-pointer px-3 -mx-3 rounded-lg transition-colors"
                          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
                          onMouseEnter={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)")}
                          onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
                          data-testid={`row-award-${i}`}
                        >
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-mono w-7" style={{ color: "rgba(255,255,255,0.25)" }}>
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="text-sm font-semibold" style={{ color: "#FDFDFD", fontFamily: "var(--font-heading)" }}>
                              {award.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-6">
                            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}>{award.award}</span>
                            <span className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>{award.year}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>

            {/* ── RATING + CLIENTS ── */}
            <section className="py-20 border-t" style={{ borderColor: "#E3E7D5", backgroundColor: "#FDFDFD" }} data-testid="section-rating">
              <div className="px-8 md:px-16 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
                  <Reveal>
                    <div className="flex items-start gap-4">
                      <div>
                        <div className="flex items-baseline gap-3 mb-2">
                          <span
                            className="font-black"
                            style={{ fontSize: "clamp(52px, 7vw, 88px)", color: "#1D1F22", fontFamily: "var(--font-heading)", letterSpacing: "-0.04em" }}
                          >
                            4.82
                          </span>
                          <span
                            className="text-xs font-bold px-2 py-1 rounded-full"
                            style={{ backgroundColor: "#C1FA1A", color: "#1D1F22", fontFamily: "var(--font-body)" }}
                          >
                            FIVERR
                          </span>
                        </div>
                        <div className="flex gap-1 mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={15} style={{ fill: "#C1FA1A", color: "#C1FA1A" }} />
                          ))}
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: "#BABAB9", maxWidth: "260px", fontFamily: "var(--font-body)" }}>
                          Based on 200+ client reviews. Consistently rated as a top-tier creative agency.
                        </p>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={100}>
                    <blockquote>
                      <div className="text-5xl font-serif leading-none mb-4" style={{ color: "#C1FA1A", opacity: 0.8 }}>&ldquo;</div>
                      <p className="text-base leading-relaxed mb-5" style={{ color: "#6C6F67", maxWidth: "420px", fontFamily: "var(--font-body)" }}>
                        There are design companies and then there are user experience.
                        Simply the best designs and best theme for fast loading.
                      </p>
                      <cite className="not-italic">
                        <span className="text-sm font-semibold" style={{ color: "#1D1F22", fontFamily: "var(--font-heading)" }}>
                          — Justin Killing
                        </span>
                      </cite>
                    </blockquote>
                  </Reveal>
                </div>

                {/* Client logos */}
                <Reveal>
                  <div className="border-t pt-10" style={{ borderColor: "#E3E7D5" }}>
                    <div className="flex flex-wrap items-center justify-between gap-8">
                      {clients.map((client) => (
                        <span
                          key={client}
                          className="font-bold text-lg tracking-tight cursor-pointer transition-colors hover:text-[#1D1F22]"
                          style={{ color: "#BABAB9", fontFamily: "var(--font-heading)" }}
                          data-testid={`logo-client-${client.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* ── BLOG ── */}

                      <section
  id="blog"
  className="top-0 relative overflow-hidden border-t"
  style={{
    borderColor: "#E3E7D5",
    backgroundColor: "#FDFDFD",
  }}
>

  {/* GRID */}
  <div className="absolute inset-0 pointer-events-none">
    {[20, 40, 60, 80].map((p) => (
      <div
        key={p}
        className="absolute top-0 bottom-100 w-px"
        style={{
          left: `${p}%`,
          backgroundColor: "rgba(186,186,185,0.15)",
        }}
      />
    ))}
  </div>

  {/* TOP */}
  <div className="relative z-20 px-8 md:px-16 pt-24 pb-16">

    <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">

      <div>

        <span
          className="uppercase tracking-[0.35em] text-xs font-bold"
          style={{
            color: "#6C6F67",
            fontFamily: "var(--font-body)",
          }}
        >
          Insights & Articles
        </span>

        <h2
          className="mt-5 font-black leading-[0.88]"
          style={{
            fontSize: "clamp(52px, 8vw, 120px)",
            letterSpacing: "-0.06em",
            fontFamily: "var(--font-heading)",
            color: "#1D1F22",
          }}
        >
          Latest
          <br />
          Blogs
        </h2>
      </div>

      <a
        href="#contact"
        className="group inline-flex items-center gap-4 px-7 py-4 rounded-full transition-all duration-500 hover:scale-[1.03]"
        style={{
          backgroundColor: "#C1FA1A",
          color: "#1D1F22",
          fontFamily: "var(--font-body)",
        }}
      >

        <span className="uppercase tracking-[0.2em] text-xs font-bold">
          View All Articles
        </span>

        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
          ↗
        </div>
      </a>
    </div>
  </div>

  {/* HORIZONTAL AREA */}
  <div className="relative h-screen overflow-hidden flex items-start">

    {/* TRACK */}
    <div className="blogs-track flex gap-10 px-8 md:px-16 pt-4 will-change-transform">

      {[...blogs, ...blogs].map((blog, i) => (

        <article
          key={i}
          className="group shrink-0 cursor-pointer"
          style={{
            width: "540px",
          }}
        >

          {/* IMAGE */}
          <div
            className="relative overflow-hidden rounded-[32px] border border-black/5 shadow-[0_15px_50px_rgba(0,0,0,0.06)]"
            style={{
              aspectRatio: "16/10",
              backgroundColor: "#ECEDE8",
            }}
          >

            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-70 group-hover:opacity-40 transition-all duration-500" />

            {/* TAG */}
            <div className="absolute top-5 left-5">

              <div className="px-5 py-2 rounded-full bg-white/85 backdrop-blur-md">

                <span
                  className="text-[10px] uppercase tracking-[0.25em] font-bold"
                  style={{
                    color: "#1D1F22",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  UI/UX DESIGN
                </span>
              </div>
            </div>

            {/* DATE */}
            <div className="absolute bottom-5 left-5">

              <span
                className="text-[11px] uppercase tracking-[0.25em] font-bold text-white"
                style={{
                  fontFamily: "var(--font-body)",
                }}
              >
                {blog.date}
              </span>
            </div>

            {/* BTN */}
            <div className="absolute bottom-5 right-5">

              <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center text-xl font-bold transition-all duration-500 group-hover:rotate-45 group-hover:scale-110">
                ↗
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="mt-7">

            <h3
              className="leading-[1] font-black transition-colors duration-300 group-hover:text-[#A8D017]"
              style={{
                fontSize: "clamp(24px, 3vw, 42px)",
                letterSpacing: "-0.05em",
                color: "#1D1F22",
                fontFamily: "var(--font-heading)",
              }}
            >
              {blog.title}
            </h3>

            <p
              className="mt-4 text-sm leading-relaxed"
              style={{
                color: "#6C6F67",
                maxWidth: "500px",
                fontFamily: "var(--font-body)",
              }}
            >
              Discover premium strategies, modern UI inspiration,
              animation techniques and high-converting digital experiences.
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>



            {/* ── CTA + FOOTER ── */}
            <section id="contact" className="relative overflow-hidden" style={{ backgroundColor: "#FDFDFD" }} data-testid="section-contact">

              {/* Vertical grid lines */}
              <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
                {[16.6, 33.3, 50, 66.6, 83.3].map((p) => (
                  <div key={p} className="absolute top-0 bottom-0 w-px" style={{ left: `${p}%`, backgroundColor: "rgba(186,186,185,0.2)" }} />
                ))}
              </div>

              {/* Giant WORK + TOGETHER with badge between */}
              <div className="relative flex items-center overflow-hidden select-none pointer-events-none pt-16" aria-hidden>
                {/* "work" — dark charcoal */}
                <span
                  className="font-black flex-shrink-0"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(120px, 19vw, 260px)",
                    lineHeight: 0.88,
                    letterSpacing: "-0.04em",
                    color: "#1D1F22",
                    marginLeft: "-0.04em",
                  }}
                >
                  work
                </span>

                {/* Circular badge — white bg, lime number, curved text */}
                <div
        className="flex-shrink-0 z-10 mx-4 pointer-events-auto"
        style={{ width: 130, height: 130 }}
      >
        <div className="relative w-[130px] h-[130px]">
          
          {/* Rotating SVG */}
          <svg
            viewBox="0 0 130 130"
            width="130"
            height="130"
            className="animate-spin-slow"
          >
            <circle
              cx="65"
              cy="65"
              r="60"
              fill="white"
              stroke="#E3E7D5"
              strokeWidth="1"
            />

            <defs>
              <path
                id="cta-circle"
                d="M 65,65 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
              />
            </defs>

            <text
              style={{
                fontSize: "7px",
                fontFamily: "var(--font-body)",
                fill: "#6C6F67",
                letterSpacing: "2.8px",
                fontWeight: 700,
              }}
            >
              <textPath href="#cta-circle">
                BASED ON NEW · THOUSAND OF CREATIVE MINDSET  
              </textPath> 
            </text>
          </svg>

          {/* Static Center Number */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              style={{
                fontSize: "36px",
                fontFamily: "var(--font-heading)",
                color: "#C1FA1A",
                fontWeight: 900,
                letterSpacing: "-0.04em",
              }}
            >
              1
            </span>
          </div>
        </div>
      </div>

                {/* "together" — lime green, bleeds right */}
                <span
                  className="font-black flex-shrink-0"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(120px, 19vw, 260px)",
                    lineHeight: 0.88,
                    letterSpacing: "-0.04em",
                    color: "#C1FA1A",
                  }}
                >
                  together
                </span>
              </div>

              {/* Content row — tagline left, logo right */}
              <Reveal>
                <div className="relative z-10 px-8 md:px-16 pt-10 pb-6 flex items-start justify-between">
                  <p
                    className="text-base leading-snug"
                    style={{ color: "#1D1F22", fontFamily: "var(--font-body)", maxWidth: "420px" }}
                  >
                    Let&apos;s make something great{" "}
                    <strong
                      className="underline underline-offset-2 decoration-[#1D1F22]"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      work together?
                    </strong>
                  </p>
                  {/* Logo mark */}
                  <a href="/" className="flex-shrink-0">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "#1D1F22" }}
                    >
                      <span className="font-black text-base" style={{ color: "#FDFDFD", fontFamily: "var(--font-heading)" }}>a</span>
                    </div>
                  </a>
                </div>
              </Reveal>

              {/* Address + contact row */}
              <Reveal delay={60}>
                <div className="relative z-10 px-8 md:px-16 pb-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-b" style={{ borderColor: "#E3E7D5" }}>
                  <div>
                    <p className="font-bold text-sm mb-1" style={{ color: "#1D1F22", fontFamily: "var(--font-heading)" }}>Ofice – Agra</p>
                    <p className="text-sm leading-relaxed" style={{ color: "#6C6F67", fontFamily: "var(--font-body)" }}>
                      Arjun nagar,<br />Agra, UP India
                    </p>
                  </div>
                
                  <div className="md:col-start-4 text-right">
                    <a
                      href="tel:+91-6397516652"
                      className="block font-semibold text-sm mb-1 hover:text-[#C1FA1A] transition-colors"
                      style={{ color: "#1D1F22", fontFamily: "var(--font-body)" }}
                    >
                      +91-6397516652
                    </a>
                    <a
                      href="mailto:kaushalabhay15@gmail.com"
                      className="block font-bold text-sm hover:text-[#C1FA1A] transition-colors"
                      style={{ color: "#1D1F22", fontFamily: "var(--font-body)" }}
                    >
                      kaushalabhay15@gmail.com
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* Bottom nav bar */}
              <div className="relative z-10 px-8 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-4" data-testid="section-footer">
                <div className="flex flex-wrap items-center gap-6">
                  {["Home", "Agency", "Expertise", "Projects", "People", "Blog", "Contact"].map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="text-sm font-medium transition-colors hover:text-[#C1FA1A]"
                      style={{ color: "#1D1F22", fontFamily: "var(--font-body)" }}
                    >
                      {link}
                    </a>
                  ))}
                </div>
                <span className="text-xs" style={{ color: " #6C6F67", fontFamily: "var(--font-body)" }}>
                  © 2025 Crafto is Proudly Powered by ThemeZaa
                </span>
              </div>
            </section>
          </main>
        );
      }
