import React, { useState, useEffect, useRef } from "react";

// ===== FADE LOGO SVG COMPONENT =====
const FadeLogo = ({ height = 30, fill = "white" }) => (
  <svg viewBox="80 420 840 170" height={height} fill={fill}>
    <polygon points="231.7,573.7 370,426.3 430.5,426.3 468.8,573.7 348.9,573.7 348.9,541.4 403.7,541.4 390,488.4 304,573.7" />
    <path d="M684,426.3H517l-48.2,147.4H634l22.9-14.7l36.9-113.3L684,426.3z M596.5,541.8H547l26.9-82.6h49.5L596.5,541.8z" />
    <polygon points="775.7,459.1 766.2,488.2 848.3,488.2 840.5,511.8 758.5,511.8 748.7,541.8 858.7,541.8 848.3,573.7 674.4,573.7 722.4,426.3 896.3,426.3 885.6,459.1" />
    <polygon points="207,458.6 197.7,487.8 275.6,488.4 254.3,511 190.1,511 169.9,573.7 103.7,573.7 151.8,426.3 333.8,426.3 303.2,458.9" />
  </svg>
);

// ===== SCROLL REVEAL HOOK =====
const useReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

// ===== NAVIGATION (removed fixed header) =====
const Nav = () => null;

// ===== HERO =====
const Hero = ({ onExplore }) => {
  const videoRef = useRef(null);
  // Let the film play alone for a beat before any UI appears.
  const [show, setShow] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShow(true), reduce ? 0 : 3000);
    return () => clearTimeout(t);
  }, []);
  // Autoplay must start muted; the section-audio manager unmutes on scroll.
  useEffect(() => {
    const v = videoRef.current;
    if (v) { v.muted = true; v.play().catch(() => {}); }
  }, []);
  return (
    <section className="hero-section" id="bet-together">
      <div className="hero-pin">
        <video ref={videoRef} className="hero-video" data-audio-section autoPlay loop muted playsInline src="/assets/hero.mp4" />
        <div className="hero-video-scrim" style={{ opacity: show ? 0.72 : 0.18 }} />
        <div className="hero-glow" />
        <div className={"hero-content " + (show ? "hero-content-in" : "hero-content-wait")}>
        <div className="hero-brand">
          <FadeLogo height={56} />
        </div>
        <div className="hero-eyebrow">Never miss a bet</div>
        <h1 className="hero-headline">
          Bet <span className="gradient-text">together.</span>
        </h1>
        <p className="hero-sub">
          Your group chat, the biggest names in sports, the sharpest cappers — every bet they place, the moment they place it, all in one app.
        </p>
        <div className="hero-actions">
          <a href="/beta" className="store-badge" aria-label="Download on the App Store">
            <svg viewBox="0 0 814 1000" width="20" height="24" fill="white"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.5-81.9-105.6-209.6-105.6-330.8 0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.6 15.7 1.3 18.2 2.6.6 6.4 1.3 10.2 1.3 45.4 0 103.5-30.4 139.5-71.4z"/></svg>
            <div className="store-badge-text">
              <span className="store-badge-small">Download on the</span>
              <span className="store-badge-big">App Store</span>
            </div>
          </a>
          <a href="/beta" className="store-badge" aria-label="Get it on Google Play">
            <svg viewBox="30 336.7 120.9 129.2" width="22" height="22"><path fill="#FFD400" d="M119.2 421.2c15.3-8.4 27-14.8 28-15.3 3.2-1.7 6.5-6.2 0-9.7-2.1-1.2-10.5-6-28-15.5l-20.1 20.3 20.1 20.2z"/><path fill="#FF3333" d="M99.1 401.1l-64.2 64.7c1.8 .6 3.8 .2 6.2-1.1 5.4-3 54.7-30 77.1-42.3l-19.1-21.3z"/><path fill="#48FF48" d="M99.1 401.1l20.1-20.2c-22.4-12.3-71.7-39.2-77.1-42.3-2.4-1.3-4.4-1.7-6.2-1.1l63.2 63.6z"/><path fill="#3BCCFF" d="M99.1 401.1L35.9 337.5c-2.5-.8-5.1-.2-7.7 1.4-1.3.8-2.2 1.5-2.7 2.1l73.6 60.1z"/></svg>
            <div className="store-badge-text">
              <span className="store-badge-small">GET IT ON</span>
              <span className="store-badge-big">Google Play</span>
            </div>
          </a>
        </div>
        <div className="hero-tabs">
          <button type="button" className="glass-tab" onClick={onExplore}>Explore the App <span className="glass-arrow">&rarr;</span></button>
          <a className="glass-tab" href="/fademedia">Fade Media <span className="glass-arrow">&rarr;</span></a>
        </div>
        <a className="hero-beta-link" href="/beta">Join the beta <span aria-hidden="true">&rarr;</span></a>
        </div>
      </div>
    </section>
  );
};

// ===== PHONE VIDEO SCREEN =====
const videoMap = {
  overview: "/assets/demo-feed.mp4",
  features: "/assets/demo-sync.mp4",
  fadeai: "/assets/demo-fadeiq-2.mp4",
  dashboard: "/assets/demo-profile-2.mp4",
};

const PhoneVideoScreen = ({ slideId = "overview" }) => {
  const videoRef = useRef(null);
  const src = videoMap[slideId] || videoMap.overview;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [src]);

  return (
    <div style={{ width:"100%", height:"100%", background:"#000", overflow:"hidden" }}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
        src={src}
      />
    </div>
  );
};

const carouselSlides = [
  {
    id: "overview",
    eyebrow: "THE APP",
    title: "Bet Together.\nWin Together.",
    subtitle: "The first platform to connect sports betting, social media, and culture — all under one roof.",
    screen: "apppreview",
    left: [
      { accent: "Global", rest: "Betting Community", label: "Cappers, Influencers, Athletes & Friends" },
      { accent: "Fade", rest: "Sync", label: "Link Every Bet From Every Major Sportsbook" },
      { accent: "Fade", rest: "AI", label: "Personalized AI Betting Coach" },
    ],
    right: [
      { accent: "Follow", rest: "& Discover", label: "Friends, Creators & Sharp Bettors" },
      { accent: "Live", rest: "Discussions", label: "Game-Day Channels & Strategy Talk" },
      { accent: "Dynamic", rest: "Bet Cards", label: "Auto-Generated & Shareable" },
      { accent: "Performance", rest: "Tracking", label: "Verified Records, ROI & Streaks" },
      { accent: "AI-Powered", rest: "Analysis", label: "Studies Your All-Time History & Suggests Adjustments" },
    ],
  },
  {
    id: "features",
    eyebrow: "BET TOGETHER",
    title: "Your Betting\nCommunity",
    subtitle: "All your sports bets in one place — sportsbooks, prediction markets, and fantasy lineups.",
    screen: "alerts",
    left: [
      { accent: "Fade", rest: "Alerts", label: "Never Miss a Bet Again. Get Notified When Friends & Celebrities Bet" },
      { accent: "Global", rest: "Network", label: "See the Biggest Bets & Longest Odds Across the Fade Network" },
      { accent: "Tail", rest: "or Fade", label: "One Tap Export to Your Sportsbook — Play It Safe or Go Against the Crowd" },
    ],
    right: [
      { accent: "Verified", rest: "Records", label: "ROI, Streaks & History — Fully Transparent" },
      { accent: "Global", rest: "Leaderboard", label: "Weekly, Monthly & All-Time Rankings" },
      { accent: "Dynamic", rest: "Bet Cards", label: "Auto-Generated & Shareable Across Socials" },
      { accent: "Smart", rest: "Alerts", label: "Never Miss a Play From Your Circle" },
    ],
  },
  {
    id: "fadeai",
    eyebrow: "FADE IQ",
    title: "Your AI\nBetting Coach",
    subtitle: "Fade IQ knows your history, roasts your repetitive ignorance, and calls out your worst habits. Built from real betting culture — not corporate AI. The most advanced betting intelligence system ever built.",
    screen: "fadeiq",
    left: [
      { accent: "Knows", rest: "Your Game", label: "Analyzes Every Bet You've Ever Made — Knows Your Strengths, Exposes Your Leaks" },
      { accent: "Calls", rest: "You Out", label: "Chirps You When You're Fadeable — Chasing Losses, Tilt Betting & Delusional Parlays" },
      { accent: "Betting", rest: "Culture AI", label: "Built From the DNA of Sports Betting — Tails, Fades, Miracle Cashes & Sunday Heartbreaks" },
    ],
    right: [
      { accent: "Talk", rest: "Your Language", label: "Not Corporate AI — Speaks Like a Bettor, Thinks Like a Sharp" },
      { accent: "Custom", rest: "Game Plans", label: "No-Tilt Staking Strategies Built From Your Actual Data" },
      { accent: "Live", rest: "Context", label: "Adjusts Advice Based on Your Current Streak & Momentum" },
      { accent: "Proprietary", rest: "Engine", label: "The Most Advanced Betting Intelligence System Ever Built" },
    ],
  },
  {
    id: "dashboard",
    eyebrow: "YOUR PROFILE",
    title: "Your Betting\nDashboard",
    subtitle: "Every bet you've ever made — synced and analyzed. Auto-tracked to help you improve, all in one place.",
    screen: "dashboard",
    left: [
      { accent: "All-Time", rest: "Record", label: "Your Complete Win/Loss History — Verified & Transparent" },
      { accent: "ROI", rest: "Tracker", label: "See Exactly Where You Win & Where You Leak" },
      { accent: "Streak", rest: "Data", label: "Hot Runs, Cold Spells & Momentum Trends" },
    ],
    right: [
      { accent: "Sport", rest: "Breakdown", label: "Performance Split by NFL, NBA, MLB & More" },
      { accent: "Bet", rest: "History", label: "Every Bet You've Ever Made — Searchable & Sortable" },
      { accent: "Shareable", rest: "Profile", label: "Show Your Real Record — No Screenshots Needed" },
      { accent: "Badge", rest: "System", label: "Earn Achievements as You Build Your Track Record" },
    ],
  },
];

// Video replaces all static screens

const FeatureCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActive(p => (p + 1) % carouselSlides.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir) => {
    setDirection(dir);
    setActive(p => (p + dir + carouselSlides.length) % carouselSlides.length);
    setPaused(true);
    setTimeout(() => setPaused(false), 12000);
  };

  const slide = carouselSlides[active];


  return (
    <section id="features" className="carousel-section" style={{background:"#050507"}} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>

      <div className="features-intro">
        <h2 className="features-intro-title">Everything Betting.<br />One App.</h2>
      </div>

      {/* Slide Content */}
      <div className="carousel-viewport" key={active}>
        {/* Tab Pills */}
        <div className="carousel-tabs">
          {carouselSlides.map((s, i) => (
            <button key={s.id} className={`carousel-tab ${i === active ? "carousel-tab-active" : ""}`} onClick={() => { setDirection(i > active ? 1 : -1); setActive(i); setPaused(true); setTimeout(() => setPaused(false), 12000); }}>
              <span className="carousel-tab-eyebrow">{s.eyebrow}</span>
            </button>
          ))}
        </div>

        <div className="section-header" style={{textAlign:"center",padding:"0 clamp(1.5rem,5vw,4rem)",marginBottom:"0"}}>
          <span className="section-eyebrow">{slide.eyebrow}</span>
          <h2 className="section-title">{slide.title.split("\n").map((l,i) => <React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>)}</h2>
          <p className="section-subtitle">{slide.subtitle}</p>
        </div>

        <div className="phone-showcase-section" style={{padding:"50px 0 30px"}}>
          <div className="phone-showcase-grid">
            <div className="phone-features-col phone-features-left">
              {slide.left.map((f, i) => (
                <div key={i} className="phone-feature-stat pf-primary">
                  <div className="pf-accent-line" />
                  <div className="phone-feature-stat-title pf-primary-title"><span className="accent">{f.accent}</span> {f.rest}</div>
                  <div className="phone-feature-stat-label">{f.label}</div>
                </div>
              ))}
            </div>
            <div className="phone-showcase-center">
              <div className="phone-frame">
                <div className="phone-vol-up" />
                <div className="phone-vol-down" />
                <div className="phone-screen">
                  <div className="phone-dynamic-island" />
                  <div style={{ width:"100%", aspectRatio:"9/19.5" }}><PhoneVideoScreen slideId={slide.id} /></div>
                  <div className="phone-screen-glare" />
                </div>
              </div>
            </div>
            <div className="phone-features-col phone-features-right">
              {slide.right.map((f, i) => (
                <div key={i} className="phone-feature-stat pf-secondary">
                  <div className="pf-accent-dot" />
                  <div className="phone-feature-stat-title"><span className="accent">{f.accent}</span> {f.rest}</div>
                  <div className="phone-feature-stat-label">{f.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{textAlign:"center", padding:"0 clamp(1.5rem,5vw,4rem)", marginTop:"2rem"}}>
          <p className="hero-desc" style={{margin:"0 auto 1.5rem", maxWidth:"600px"}}>Never miss a bet — see every pick that matters, from your friends to the biggest voices in sports. Tail it, fade it, and join the conversation.</p>
          <div className="hero-actions">
            <a href="/beta" className="store-badge" aria-label="Download on the App Store">
              <svg viewBox="0 0 814 1000" width="20" height="24" fill="white"><path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.5-81.9-105.6-209.6-105.6-330.8 0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.6 15.7 1.3 18.2 2.6.6 6.4 1.3 10.2 1.3 45.4 0 103.5-30.4 139.5-71.4z"/></svg>
              <div className="store-badge-text">
                <span className="store-badge-small">Download on the</span>
                <span className="store-badge-big">App Store</span>
              </div>
            </a>
            <a href="/beta" className="store-badge" aria-label="Get it on Google Play">
              <svg viewBox="30 336.7 120.9 129.2" width="22" height="22"><path fill="#FFD400" d="M119.2 421.2c15.3-8.4 27-14.8 28-15.3 3.2-1.7 6.5-6.2 0-9.7-2.1-1.2-10.5-6-28-15.5l-20.1 20.3 20.1 20.2z"/><path fill="#FF3333" d="M99.1 401.1l-64.2 64.7c1.8 .6 3.8 .2 6.2-1.1 5.4-3 54.7-30 77.1-42.3l-19.1-21.3z"/><path fill="#48FF48" d="M99.1 401.1l20.1-20.2c-22.4-12.3-71.7-39.2-77.1-42.3-2.4-1.3-4.4-1.7-6.2-1.1l63.2 63.6z"/><path fill="#3BCCFF" d="M99.1 401.1L35.9 337.5c-2.5-.8-5.1-.2-7.7 1.4-1.3.8-2.2 1.5-2.7 2.1l73.6 60.1z"/></svg>
              <div className="store-badge-text">
                <span className="store-badge-small">GET IT ON</span>
                <span className="store-badge-big">Google Play</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button className="carousel-arrow carousel-arrow-left" onClick={() => go(-1)} aria-label="Previous">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button className="carousel-arrow carousel-arrow-right" onClick={() => go(1)} aria-label="Next">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 6 15 12 9 18"/></svg>
      </button>
    </section>
  );
};
// ===== COMMUNITY SECTION =====
const Community = () => (
  <section className="section-dark" style={{ paddingBottom: "0" }}>
    <Reveal className="section-header">
      <span className="section-eyebrow">BET TOGETHER</span>
      <h2 className="section-title">Your Betting<br />Community</h2>
    </Reveal>

    <div className="community-content">
      <Reveal delay={0.1}>
        <div className="community-block">
          <p className="community-text">
            Our social-first platform is designed to share picks with your friends, fade your least favorite influencer, and connect with the largest betting community in the world. Our users share picks, talk trash, track results, and learn from their bets in real time.
          </p>
          <p className="community-highlight">
            FADE connects a sports betting community with millions of followers under one platform.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

// ===== WHY FADE — full-screen scroll video (like the hero) =====
const WhyFade = () => {
  const ref = useRef(null);
  const videoRef = useRef(null);
  // The film waits until the user scrolls it into view, then plays from the
  // top — holding the first frame for 1s (and on every loop) so the start of
  // the clip never gets cut off.
  useEffect(() => {
    const v = videoRef.current;
    const sec = ref.current;
    if (!v || !sec) return;
    let timer = 0;
    const holdThenPlay = () => {
      try { v.pause(); v.currentTime = 0; } catch (e) {}
      v.dataset.holding = "1";
      clearTimeout(timer);
      timer = setTimeout(() => { delete v.dataset.holding; v.play().catch(() => {}); }, 1000);
    };
    v.addEventListener("ended", holdThenPlay);
    // Keep the first frame parked until the section is actually on screen.
    v.dataset.holding = "1";
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        holdThenPlay();
      }
    }, { threshold: 0.4 });
    io.observe(sec);
    return () => { clearTimeout(timer); io.disconnect(); v.removeEventListener("ended", holdThenPlay); };
  }, []);
  return (
    <>
      <section className="whyfade-section" ref={ref}>
        <div className="whyfade-pin">
          <video ref={videoRef} className="whyfade-video" data-audio-section muted playsInline preload="auto" src="/assets/why-fade-2.mp4" />
          <div className="whyfade-scrim" style={{ opacity: 0.15 }} />
        </div>
      </section>
    </>
  );
};

// ===== COMPATIBILITY =====
// Sportsbook logos (real app icons)
const sportsbooksRow1 = [
  { img: "/assets/sportsbooks/fanduel.png", name: "FanDuel" },
  { img: "/assets/sportsbooks/draftkings.png", name: "DraftKings" },
  { img: "/assets/sportsbooks/betmgm.png", name: "BetMGM" },
  { img: "/assets/sportsbooks/caesars.png", name: "Caesars" },
  { img: "/assets/sportsbooks/hardrock.png", name: "Hard Rock" },
  { img: "/assets/sportsbooks/betrivers.png", name: "BetRivers" },
];
const sportsbooksRow2 = [
  { img: "/assets/sportsbooks/prizepicks.png", name: "PrizePicks" },
  { img: "/assets/sportsbooks/underdog.png", name: "Underdog" },
  { img: "/assets/sportsbooks/sleeper.png", name: "Sleeper" },
  { img: "/assets/sportsbooks/fliff.png", name: "Fliff" },
  { img: "/assets/sportsbooks/kalshi.png", name: "Kalshi" },
  { img: "/assets/sportsbooks/thescore.png", name: "theScore" },
];

const MarqueeRow = ({ items, reverse = false }) => {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-track-wrapper">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`}>
        {doubled.map((s, i) => (
          <div key={i} className="sb-card">
            <img src={s.img} alt={s.name} width="56" height="56" style={{ borderRadius: "14px" }} />
            <span className="sb-name">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Compatibility = () => (
  <section id="compatibility" className="section-primary">
    <Reveal className="section-header">
      <span className="section-eyebrow">FADESYNC</span>
      <h2 className="section-title">Every Sportsbook.<br />One Tap.</h2>
      <p className="section-subtitle">Stop toggling between group chats and betting apps — Fade brings every pick, play, and win into one streamlined feed. Get the alert, choose your side, and export directly to your sportsbook to place the live wager instantly.</p>
    </Reveal>
    <div className="sb-marquee-container">
      <MarqueeRow items={sportsbooksRow1} />
      <MarqueeRow items={sportsbooksRow2} reverse />
    </div>
  </section>
);

// ===== CTA =====
const CTA = () => (
  <section className="cta-section">
    <Reveal className="cta-content">
      <h2>Welcome to<br /><span className="gradient-text">FADE</span></h2>
      <p>Sports betting isn't solo anymore. Download FADE and bet together.</p>
      <div className="cta-actions">
        <a href="/beta" className="btn-primary" style={{ padding: "1rem 2.5rem", fontSize: "1.0625rem" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polygon points="10,8 16,12 10,16" /></svg>
          Download Today
        </a>
        <a href="https://discord.gg/3jrsnpjJ" target="_blank" rel="noopener" className="btn-secondary" style={{ padding: "1rem 2.5rem", fontSize: "1.0625rem" }}>🎮 Join Discord</a>
      </div>
    </Reveal>
  </section>
);

// ===== FOOTER =====
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-brand">
        <FadeLogo height={26} />
        <p>The social sports bet tracking platform. Share picks, track records, and bet together.</p>
      </div>
      <div className="footer-col"><h5>Product</h5><a href="#features">Features</a><a href="#fadeai">Fade IQ</a><a href="#compatibility">Sportsbooks</a></div>
      <div className="footer-col"><h5>Company</h5><a href="/about">About</a><a href="https://www.fade.bet/support">Contact</a><a href="#">Blog</a><a href="#">Press</a></div>
      <div className="footer-col"><h5>Legal</h5><a href="https://www.fade.bet/privacy">Privacy Policy</a><a href="https://www.fade.bet/terms">Terms of Service</a><a href="https://www.fade.bet/support">Support</a></div>
    </div>
    <div className="footer-bottom">
      <p>© 2026 Fade Inc. All rights reserved. You must be 21+ to use this app. Please bet responsibly.</p>
      <div className="footer-socials">
        <a href="https://x.com/fade__bet" target="_blank" rel="noopener">𝕏</a>
        <a href="https://www.instagram.com/fade.bet/" target="_blank" rel="noopener">📷</a>
        <a href="https://www.tiktok.com/@fade_bet" target="_blank" rel="noopener">♫</a>
        <a href="https://discord.gg/3jrsnpjJ" target="_blank" rel="noopener">💬</a>
      </div>
    </div>
    <div className="disclaimer">FADE is a social platform for sharing sports betting picks. FADE does not accept wagers or facilitate gambling. Always gamble responsibly. If you or someone you know has a gambling problem, call 1-800-GAMBLER.</div>
  </footer>
);

// ===== MAIN APP =====
export default function FadeWebsite() {
  const [explored, setExplored] = useState(false);
  const handleExplore = () => {
    setExplored(true);
    setTimeout(() => {
      const el = document.getElementById("explore-start");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };
  // Section-tied audio: unmute the full-screen video the user is scrolling
  // through, mute the rest; audio only starts once the user begins scrolling.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vids = Array.from(document.querySelectorAll("video[data-audio-section]"));
    if (!vids.length) return;
    let started = false;
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight || 1;
      let active = null, best = 0;
      for (const v of vids) {
        const sec = v.closest("section") || v.parentElement;
        const r = sec.getBoundingClientRect();
        const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        if (visible > best) { best = visible; active = v; }
      }
      const allow = started && best > vh * 0.5; // section must own the viewport
      for (const v of vids) {
        if (allow && v === active) {
          if (v.muted) { v.muted = false; v.volume = 1; }
          // resume if paused, but never override a deliberate 1s start-hold
          if (v.paused && !v.dataset.holding) { const pr = v.play(); if (pr) pr.catch(() => {}); }
        } else if (!v.muted) {
          v.muted = true;
        }
      }
    };
    const onScroll = () => {
      started = true;
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; update(); });
    };
    // Some browsers won't unmute on a wheel-scroll alone (needs a gesture);
    // priming on the first pointer/touch/key makes the scroll-unmute reliable.
    const prime = () => { started = true; update(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", prime, { once: true });
    window.addEventListener("touchstart", prime, { once: true });
    window.addEventListener("keydown", prime, { once: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", prime);
      window.removeEventListener("touchstart", prime);
      window.removeEventListener("keydown", prime);
    };
  }, [explored]);
  return (
    <>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Oswald:wght@500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Anton&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior:smooth; font-size:16px; }
body { font-family:'Inter',-apple-system,sans-serif; background:#050507; color:#f0f0f5; overflow-x:hidden; -webkit-font-smoothing:antialiased; }
::-webkit-scrollbar { width:6px; }
::-webkit-scrollbar-track { background:#050507; }
::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.1); border-radius:3px; }
a { color:inherit; }

/* ===== NAV ===== */
.nav-links-desktop { display:flex; align-items:center; gap:2rem; }
.nav-links-desktop a { color:#8a8a9a; text-decoration:none; font-size:0.875rem; font-weight:500; letter-spacing:0.02em; transition:color 0.2s; position:relative; }
.nav-links-desktop a:hover { color:#f0f0f5; }
.nav-links-desktop a::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:1.5px; background:#3b82f6; transition:width 0.3s; }
.nav-links-desktop a:hover::after { width:100%; }
.nav-cta-btn { background:linear-gradient(135deg,#3b82f6,#2563eb)!important; color:white!important; padding:0.5rem 1.25rem; border-radius:8px; font-weight:600!important; font-size:0.8125rem!important; box-shadow:0 0 20px rgba(59,130,246,0.2); transition:all 0.3s; }
.nav-cta-btn:hover { transform:translateY(-1px); box-shadow:0 0 30px rgba(59,130,246,0.35); }
.nav-cta-btn::after { display:none!important; }
.mobile-menu-toggle { display:none; background:none; border:none; cursor:pointer; padding:8px; }
.mobile-menu-toggle span { display:block; width:22px; height:2px; background:#f0f0f5; margin:5px 0; border-radius:2px; }
@media(max-width:768px) { .nav-links-desktop{display:none;} .mobile-menu-toggle{display:block;} }

/* ===== HERO ===== */
.hero-section { position:relative; display:flex; flex-direction:column; align-items:center; padding:28px clamp(1.5rem,5vw,4rem) 0; text-align:center; overflow:hidden; background:#050507; }
.hero-grid { position:absolute; inset:0; z-index:0; opacity:0.025; background-image:linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px); background-size:80px 80px; mask-image:radial-gradient(ellipse 60% 50% at 50% 40%,black 20%,transparent 70%); -webkit-mask-image:radial-gradient(ellipse 60% 50% at 50% 40%,black 20%,transparent 70%); }
.hero-content { position:relative; z-index:2; max-width:820px; display:flex; flex-direction:column; align-items:center; flex:1; justify-content:center; }
.hero-brand { display:flex; flex-direction:column; align-items:center; gap:0.5rem; margin-bottom:1.5rem; }
.hero-tabs { display:flex; align-items:center; justify-content:center; gap:0.375rem; margin-bottom:2.25rem; }
.hero-tab { padding:0.4375rem 1.125rem; border-radius:100px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); color:rgba(255,255,255,0.4); font-family:'Inter',sans-serif; font-size:0.75rem; font-weight:600; letter-spacing:0.04em; cursor:pointer; transition:all 0.25s ease; }
.hero-tab:hover { background:rgba(59,130,246,0.08); border-color:rgba(59,130,246,0.2); color:rgba(255,255,255,0.85); }
.hero-tab:first-child { background:rgba(59,130,246,0.1); border-color:rgba(59,130,246,0.25); color:#3b82f6; }
.hero-title { font-size:clamp(2.5rem,6vw,4.5rem); font-weight:900; line-height:1.04; letter-spacing:-0.045em; margin-bottom:1.25rem; }
.gradient-text { background:linear-gradient(135deg,#3b82f6 0%,#e0eaff 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
.hero-desc { font-size:clamp(0.9375rem,1.35vw,1.0625rem); color:rgba(255,255,255,0.45); line-height:1.7; max-width:580px; margin:0 auto 2rem; }
.hero-actions { display:flex; align-items:center; justify-content:center; gap:0.75rem; margin-bottom:2.5rem; flex-wrap:wrap; }
.anim-1{animation:fadeUp 0.6s ease both;} .anim-2{animation:fadeUp 0.6s 0.06s ease both;} .anim-3{animation:fadeUp 0.6s 0.12s ease both;} .anim-4{animation:fadeUp 0.6s 0.18s ease both;} .anim-5{animation:fadeUp 0.6s 0.24s ease both;}
@keyframes fadeUp { from{opacity:0;transform:translateY(18px);} to{opacity:1;transform:translateY(0);} }

/* ===== HERO REFRESH (scroll-driven: video first, text loads on scroll) ===== */
.hero-section { padding:0!important; height:100vh; min-height:0; background:#050507; overflow:visible; display:block; }
.hero-pin { position:relative; top:0; height:100vh; overflow:hidden; display:flex; align-items:center; justify-content:center; }
.hero-glow { position:absolute; top:8%; left:50%; transform:translateX(-50%); width:min(920px,94vw); height:540px; z-index:1; pointer-events:none; background:radial-gradient(ellipse at center, rgba(59,130,246,0.2) 0%, rgba(59,130,246,0.05) 40%, transparent 68%); filter:blur(30px); }
.hero-brand { margin-bottom:1.1rem; }
.hero-eyebrow { font-family:'Oswald',sans-serif; font-size:0.95rem; font-weight:600; letter-spacing:0.22em; text-transform:uppercase; color:rgba(59,130,246,0.9); margin-bottom:0.9rem; }
.hero-headline { font-family:'Oswald',sans-serif; font-size:clamp(2.9rem,7.2vw,5.5rem); font-weight:700; line-height:0.98; letter-spacing:0.005em; text-transform:uppercase; margin:0 0 1.35rem; }
.hero-sub { font-size:clamp(0.98rem,1.4vw,1.15rem); color:rgba(255,255,255,0.5); line-height:1.7; max-width:600px; margin:0 auto 2.25rem; }
.hero-sub strong { color:rgba(255,255,255,0.92); font-weight:600; }
.hero-trust { display:flex; gap:0.5rem 1.4rem; align-items:center; justify-content:center; flex-wrap:wrap; margin-top:1.75rem; color:rgba(255,255,255,0.4); font-family:'JetBrains Mono',monospace; font-size:0.7rem; font-weight:500; letter-spacing:0.08em; text-transform:uppercase; }
.hero-trust span { display:inline-flex; align-items:center; gap:0.55rem; }
.hero-trust .dot { width:5px; height:5px; border-radius:50%; background:#3b82f6; box-shadow:0 0 8px rgba(59,130,246,0.7); }
@media(max-width:480px){ .hero-trust{gap:0.4rem 0.9rem; font-size:0.62rem;} .hero-section{min-height:auto; padding-top:36px;} }
.hero-video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; }
.hero-video-scrim { position:absolute; inset:0; z-index:1; pointer-events:none; background:radial-gradient(ellipse 75% 65% at 50% 45%, rgba(5,5,7,0.25) 0%, rgba(5,5,7,0.7) 60%, #050507 100%); }
.hero-content { position:relative; z-index:3; max-width:820px; padding:0 clamp(1.5rem,5vw,4rem); will-change:opacity,transform; }
.hero-hint { position:absolute; bottom:2rem; left:50%; transform:translateX(-50%); z-index:4; display:flex; flex-direction:column; align-items:center; gap:0.6rem; color:rgba(255,255,255,0.6); font-family:'JetBrains Mono',monospace; font-size:0.65rem; letter-spacing:0.22em; text-transform:uppercase; pointer-events:none; }
.hero-hint .mouse { width:24px; height:38px; border:2px solid rgba(255,255,255,0.4); border-radius:14px; position:relative; }
.hero-hint .mouse::before { content:''; position:absolute; top:7px; left:50%; transform:translateX(-50%); width:3px; height:7px; background:rgba(255,255,255,0.7); border-radius:2px; animation:heroWheel 1.5s infinite; }
@keyframes heroWheel { 0%{opacity:0; transform:translate(-50%,0);} 30%{opacity:1;} 100%{opacity:0; transform:translate(-50%,12px);} }
.hero-sound { position:absolute; bottom:2rem; right:2rem; z-index:5; display:inline-flex; align-items:center; gap:0.5rem; padding:0.55rem 1rem; background:rgba(0,0,0,0.4); border:1px solid rgba(255,255,255,0.18); border-radius:999px; color:rgba(255,255,255,0.75); font-family:'JetBrains Mono',monospace; font-size:0.66rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; cursor:pointer; transition:all 0.25s ease; }
.hero-sound:hover { color:#fff; border-color:rgba(255,255,255,0.4); background:rgba(0,0,0,0.55); }
@media (max-width:480px) { .hero-sound { bottom:1.2rem; right:1.2rem; padding:0.5rem 0.8rem; } }
@media (prefers-reduced-motion: reduce) { .hero-section { height:auto; } .hero-pin { position:relative; } }

.btn-primary { display:inline-flex; align-items:center; gap:0.5rem; padding:0.75rem 1.75rem; background:linear-gradient(135deg,#3b82f6,#2563eb); color:white; border:none; border-radius:10px; font-family:'Inter',sans-serif; font-size:0.9375rem; font-weight:600; cursor:pointer; text-decoration:none; transition:all 0.25s ease; box-shadow:0 2px 16px rgba(59,130,246,0.25); }
.btn-primary:hover { transform:translateY(-1px); box-shadow:0 6px 28px rgba(59,130,246,0.35); }
.btn-secondary { display:inline-flex; align-items:center; gap:0.5rem; padding:0.75rem 1.75rem; background:rgba(255,255,255,0.03); color:rgba(255,255,255,0.7); border:1px solid rgba(255,255,255,0.08); border-radius:10px; font-family:'Inter',sans-serif; font-size:0.9375rem; font-weight:500; cursor:pointer; text-decoration:none; transition:all 0.25s ease; }
.btn-secondary:hover { background:rgba(255,255,255,0.06); border-color:rgba(255,255,255,0.12); color:#f0f0f5; transform:translateY(-1px); }

.store-badge { display:inline-flex; align-items:center; gap:0.65rem; padding:0.65rem 1.5rem 0.65rem 1.25rem; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.12); border-radius:12px; text-decoration:none; color:white; transition:all 0.25s ease; }
.store-badge:hover { background:rgba(255,255,255,0.08); border-color:rgba(255,255,255,0.2); transform:translateY(-1px); box-shadow:0 4px 20px rgba(0,0,0,0.3); }
.store-badge-text { display:flex; flex-direction:column; line-height:1.15; }
.store-badge-small { font-size:0.6rem; font-weight:400; letter-spacing:0.02em; color:rgba(255,255,255,0.7); }
.store-badge-big { font-size:1.1rem; font-weight:600; letter-spacing:-0.01em; }

/* ===== PHONES ===== */
.phone-showcase-section { padding:60px clamp(1.5rem,5vw,4rem) 40px; background:radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.05) 0%, transparent 70%); }
.phone-showcase-grid { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:clamp(1.5rem, 3vw, 3.5rem); max-width:1280px; margin:0 auto; }
.phone-showcase-center { display:flex; justify-content:center; position:relative; }
.phone-showcase-center::before { content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:420px; height:420px; background:radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0.04) 40%, transparent 70%); border-radius:50%; pointer-events:none; z-index:0; }
.phone-features-col { display:flex; flex-direction:column; gap:0; }
.phone-features-left { align-items:stretch; text-align:right; }
.phone-features-right { align-items:stretch; text-align:left; }
.phone-feature-stat { position:relative; padding:1.25rem 0; }
.phone-feature-stat + .phone-feature-stat { border-top:1px solid rgba(255,255,255,0.06); }
.phone-feature-stat-title { font-size:1.15rem; font-weight:600; letter-spacing:-0.01em; color:rgba(255,255,255,0.7); }
.phone-feature-stat-title .accent { color:#3b82f6; }
.phone-feature-stat-label { font-size:0.7rem; color:rgba(255,255,255,0.28); text-transform:uppercase; letter-spacing:0.08em; font-weight:500; margin-top:0.2rem; }

/* Primary stats - left side */
.pf-primary { padding:1.5rem 1.75rem 1.5rem 0; }
.pf-primary-title { font-size:1.75rem!important; font-weight:800!important; color:#f0f0f5!important; letter-spacing:-0.025em!important; }
.pf-primary .phone-feature-stat-label { font-size:0.8rem; color:rgba(255,255,255,0.35); }
.pf-accent-line { position:absolute; right:0; top:50%; transform:translateY(-50%); width:3px; height:50%; background:linear-gradient(180deg, transparent, #3b82f6, transparent); border-radius:2px; }

/* Secondary stats - right side */
.pf-secondary { padding:1.25rem 0 1.25rem 1.75rem; }
.pf-accent-dot { position:absolute; left:0; top:50%; transform:translateY(-50%); width:6px; height:6px; background:#3b82f6; border-radius:50%; box-shadow:0 0 8px rgba(59,130,246,0.4); }

@media(max-width:900px) { .phone-showcase-grid{grid-template-columns:1fr; gap:1rem;} .phone-features-col{display:none;} .phone-showcase-section{padding:20px 0 10px!important;} .pf-accent-line{display:none;} .pf-accent-dot{display:none;} }
@media(max-width:480px) { .phone-features-col{flex-direction:column;} .phone-feature-stat + .phone-feature-stat{border-left:none; border-top:1px solid rgba(255,255,255,0.06);} .pf-primary-title{font-size:1.4rem!important;} }

/* Carousel */
.carousel-section { position:relative; padding:20px clamp(1.5rem,5vw,4rem) 40px; overflow:hidden; }
.features-intro { text-align:center; max-width:820px; margin:0 auto 2.25rem; padding:8px clamp(1.5rem,5vw,4rem) 0; }
.features-intro-title { font-family:'Oswald',sans-serif; font-weight:700; text-transform:uppercase; letter-spacing:0.005em; line-height:1.0; font-size:clamp(2.4rem,5.5vw,4rem); color:#fff; }
/* demote the per-slide title so the section headline leads */
.carousel-section .section-header .section-title { font-size:clamp(1.4rem,3vw,2rem); }
.carousel-tabs { display:flex; justify-content:center; gap:0.5rem; margin-bottom:2.5rem; }
.carousel-tab { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:100px; padding:0.6rem 1.5rem; cursor:pointer; transition:all 0.3s ease; color:rgba(255,255,255,0.45); font-size:0.75rem; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; }
.carousel-tab:hover { background:rgba(255,255,255,0.07); color:rgba(255,255,255,0.7); border-color:rgba(255,255,255,0.12); }
.carousel-tab-active { background:rgba(59,130,246,0.12); border-color:rgba(59,130,246,0.35); color:#3b82f6; box-shadow:0 0 20px rgba(59,130,246,0.08); }
.carousel-tab-eyebrow { font-family:inherit; }

.carousel-viewport { animation:carouselFadeIn 0.5s ease-out; }
@keyframes carouselFadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }

.carousel-arrow { position:absolute; top:50%; transform:translateY(-50%); width:44px; height:44px; border-radius:50%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); color:rgba(255,255,255,0.4); cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.25s ease; z-index:10; }
.carousel-arrow:hover { background:rgba(59,130,246,0.12); border-color:rgba(59,130,246,0.3); color:#3b82f6; box-shadow:0 0 20px rgba(59,130,246,0.12); }
.carousel-arrow-left { left:clamp(0.5rem,2vw,2rem); }
.carousel-arrow-right { right:clamp(0.5rem,2vw,2rem); }

.carousel-dots { display:flex; justify-content:center; gap:0.5rem; margin-top:1.5rem; }
.carousel-dot { width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,0.12); border:none; cursor:pointer; transition:all 0.3s ease; padding:0; }
.carousel-dot:hover { background:rgba(255,255,255,0.25); }
.carousel-dot-active { background:#3b82f6; box-shadow:0 0 10px rgba(59,130,246,0.4); width:24px; border-radius:4px; }

.carousel-progress { width:200px; height:2px; background:rgba(255,255,255,0.06); border-radius:2px; margin:1rem auto 0; overflow:hidden; }
.carousel-progress-bar { height:100%; width:100%; background:linear-gradient(90deg, #3b82f6, #60a5fa); border-radius:2px; transform-origin:left; animation:carouselProgress 7s linear; }
@keyframes carouselProgress { from { transform:scaleX(0); } to { transform:scaleX(1); } }

@media(max-width:900px) { .carousel-arrow{display:none;} .carousel-tabs{flex-wrap:nowrap; margin-bottom:1.5rem; gap:0.25rem;} .carousel-section .section-header{margin-bottom:0;} .carousel-section .section-subtitle{font-size:0.8125rem; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;} }
@media(max-width:480px) { .carousel-tab{padding:0.4rem 0.65rem; font-size:0.55rem; letter-spacing:0.04em;} }
.phone-frame { position:relative; z-index:1; width:clamp(300px, 28vw, 380px); border-radius:48px; overflow:visible; padding:8px; background:linear-gradient(160deg, #2a2a2e 0%, #1c1c1f 20%, #141416 50%, #1c1c1f 80%, #2a2a2e 100%); box-shadow:0 0 0 0.5px rgba(255,255,255,0.1), 0 0 0 1px rgba(0,0,0,0.8), 0 20px 60px rgba(0,0,0,0.7), 0 40px 80px rgba(0,0,0,0.4), inset 0 0.5px 0 rgba(255,255,255,0.08), inset 0 -0.5px 0 rgba(255,255,255,0.03); transition:transform 0.5s cubic-bezier(0.23,1,0.32,1); }
.phone-frame::before { content:''; position:absolute; right:-3px; top:22%; width:3px; height:14%; background:linear-gradient(180deg, #2a2a2e 0%, #1c1c1f 20%, #141416 50%, #1c1c1f 80%, #2a2a2e 100%); border-radius:0 2px 2px 0; box-shadow:1px 0 2px rgba(0,0,0,0.4); }
.phone-frame::after { content:''; position:absolute; left:-3px; top:18%; width:3px; height:8%; background:linear-gradient(180deg, #2a2a2e 0%, #1c1c1f 20%, #141416 50%, #1c1c1f 80%, #2a2a2e 100%); border-radius:2px 0 0 2px; box-shadow:-1px 0 2px rgba(0,0,0,0.4); }
.phone-screen { position:relative; width:100%; border-radius:42px; overflow:hidden; background:#000; box-shadow:inset 0 0 0 1px rgba(0,0,0,0.9); }
.phone-screen video { width:100%; height:100%; object-fit:cover; display:block; }
.phone-dynamic-island { position:absolute; top:10px; left:50%; transform:translateX(-50%); width:100px; height:30px; background:#000; border-radius:18px; z-index:10; box-shadow:0 0 0 1px rgba(0,0,0,0.9); }
.phone-dynamic-island::before { content:''; position:absolute; top:50%; right:10px; transform:translateY(-50%); width:8px; height:8px; border-radius:50%; background:radial-gradient(circle at 40% 40%, #1a1a2e 0%, #0a0a14 60%, #000 100%); }
.phone-screen-glare { position:absolute; top:0; left:0; right:0; bottom:0; background:linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 30%); pointer-events:none; z-index:5; border-radius:42px; }
.phone-screen-glare::after { display:none; }
.phone-vol-up { position:absolute; left:-3px; top:26%; width:3px; height:8%; background:linear-gradient(180deg, #2a2a2e 0%, #1c1c1f 20%, #141416 50%, #1c1c1f 80%, #2a2a2e 100%); border-radius:2px 0 0 2px; z-index:3; box-shadow:-1px 0 2px rgba(0,0,0,0.4); }
.phone-vol-down { position:absolute; left:-3px; top:36%; width:3px; height:8%; background:linear-gradient(180deg, #2a2a2e 0%, #1c1c1f 20%, #141416 50%, #1c1c1f 80%, #2a2a2e 100%); border-radius:2px 0 0 2px; z-index:3; box-shadow:-1px 0 2px rgba(0,0,0,0.4); }
.phone-frame:hover { transform:translateY(-4px)!important; z-index:2; box-shadow:0 0 0 0.5px rgba(255,255,255,0.1), 0 0 0 1px rgba(0,0,0,0.8), 0 32px 70px rgba(0,0,0,0.6), inset 0 0.5px 0 rgba(255,255,255,0.08); }
.phone-label { position:absolute; bottom:14px; left:50%; transform:translateX(-50%); padding:0.3rem 0.75rem; background:rgba(0,0,0,0.7); backdrop-filter:blur(12px); border-radius:6px; font-size:0.625rem; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; white-space:nowrap; border:1px solid rgba(255,255,255,0.06); }
@media(max-width:768px) { .phone-frame{width:220px; border-radius:40px; padding:7px;} .phone-screen{border-radius:34px;} .phone-dynamic-island{width:80px; height:24px; top:8px;} }
@media(max-width:480px) { .phone-frame{width:180px; border-radius:34px; padding:6px;} .phone-screen{border-radius:30px;} .phone-dynamic-island{width:68px; height:20px; top:7px;} .phone-dynamic-island::before{width:6px; height:6px; right:8px;} }

/* ===== SECTIONS ===== */
.section-primary { position:relative; padding:80px clamp(1.5rem,5vw,4rem); background:#050507; }
.section-dark { position:relative; padding:80px clamp(1.5rem,5vw,4rem); background:#08080d; border-top:1px solid rgba(255,255,255,0.04); border-bottom:1px solid rgba(255,255,255,0.04); }
.section-header { text-align:center; max-width:640px; margin:0 auto 3rem; }
.section-eyebrow { display:inline-block; font-family:'Oswald',sans-serif; font-size:1.0625rem; font-weight:600; letter-spacing:0.22em; text-transform:uppercase; color:rgba(59,130,246,0.85); margin-bottom:1.125rem; }
.section-title { font-family:'Oswald',sans-serif; font-size:clamp(2rem,4.4vw,3rem); font-weight:700; letter-spacing:0.005em; text-transform:uppercase; line-height:1.05; margin-bottom:1rem; }
.section-subtitle { font-size:0.9375rem; color:rgba(255,255,255,0.4); line-height:1.65; }

/* ===== SOCIAL ===== */
.bet-together-content { max-width:840px; margin:0 auto; }
.big-text { font-size:clamp(1rem,1.8vw,1.1875rem); color:rgba(255,255,255,0.45); line-height:1.75; margin-bottom:1.5rem; }
.big-text strong { color:rgba(255,255,255,0.9); font-weight:600; }
.big-text.highlight { color:rgba(255,255,255,0.85); font-weight:500; }
.fade-origin { margin-top:2rem; padding:1.75rem; background:rgba(59,130,246,0.03); border:1px solid rgba(59,130,246,0.08); border-radius:14px; }
.fade-origin-label { font-family:'JetBrains Mono',monospace; font-size:0.6875rem; font-weight:700; letter-spacing:0.15em; text-transform:uppercase; color:#3b82f6; margin-bottom:1rem; }
.fade-origin .big-text { margin-bottom:1rem; }
.fade-origin .big-text:last-child { margin-bottom:0; }
.social-stats { display:flex; align-items:center; justify-content:center; gap:2.5rem; flex-wrap:wrap; max-width:1060px; margin:3rem auto 0; }
.social-stat { text-align:center; }
.social-stat-title { font-size:1.5rem; font-weight:800; letter-spacing:-0.02em; }
.social-stat-title .accent { color:#3b82f6; }
.social-stat-label { font-size:0.75rem; color:rgba(255,255,255,0.4); text-transform:uppercase; letter-spacing:0.1em; font-weight:500; margin-top:0.25rem; }
.social-stat-divider { width:1px; height:32px; background:rgba(255,255,255,0.08); }
@media(max-width:768px) { .social-stats{gap:1.5rem;} .social-stat-divider{display:none;} .social-stat-title{font-size:1.25rem;} }

/* ===== FEATURES ===== */
.features-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.25rem; max-width:1100px; margin:0 auto; }
.feature-card { position:relative; padding:2rem; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; overflow:hidden; transition:all 0.3s cubic-bezier(0.23,1,0.32,1); }
.feature-card::before { content:''; position:absolute; top:0; left:0; right:0; height:1.5px; background:linear-gradient(90deg,transparent,var(--card-accent,#3b82f6),transparent); opacity:0; transition:opacity 0.3s; }
.feature-card:hover { background:rgba(255,255,255,0.04); border-color:rgba(255,255,255,0.07); transform:translateY(-4px); box-shadow:0 16px 48px rgba(0,0,0,0.25); }
.feature-card:hover::before { opacity:1; }
.feature-card.large { grid-column:span 2; display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; align-items:center; }
.feature-icon { width:48px; height:48px; border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:1.25rem; }
.feature-card h3 { font-size:1.125rem; font-weight:700; letter-spacing:-0.02em; margin-bottom:0.625rem; }
.feature-card p { font-size:0.875rem; color:rgba(255,255,255,0.4); line-height:1.6; }
.feature-tag { display:inline-block; padding:0.25rem 0.65rem; border-radius:6px; font-size:0.6875rem; font-weight:600; letter-spacing:0.05em; text-transform:uppercase; margin-bottom:1rem; }
.feature-visual { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:14px; padding:1.5rem; display:flex; flex-direction:column; gap:0.75rem; }
.mock-bet-card { background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); border-radius:10px; padding:1rem; display:flex; justify-content:space-between; align-items:center; }
.mock-bet-left { display:flex; align-items:center; gap:0.75rem; }
.mock-avatar { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.75rem; font-weight:700; color:white; }
.mock-name { font-size:0.8125rem; font-weight:600; }
.mock-pick { font-size:0.6875rem; color:#55556a; margin-top:2px; }
.mock-odds { font-family:'JetBrains Mono',monospace; font-size:0.8125rem; font-weight:700; padding:0.3rem 0.6rem; border-radius:6px; }
@media(max-width:1024px) { .features-grid{grid-template-columns:repeat(2,1fr);} .feature-card.large{grid-column:span 2;} }
@media(max-width:768px) { .features-grid{grid-template-columns:1fr;} .feature-card.large{grid-column:span 1;grid-template-columns:1fr;} }

/* ===== FADEAI ===== */
.fadeai-layout { display:grid; grid-template-columns:1fr 1fr; gap:3rem; max-width:1060px; margin:0 auto; align-items:center; }
.fadeai-features { display:flex; flex-direction:column; gap:1.25rem; }
.fadeai-feature { display:flex; gap:1rem; padding:1.25rem; background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:12px; transition:all 0.25s ease; }
.fadeai-feature:hover { background:rgba(255,255,255,0.04); border-color:rgba(139,92,246,0.12); transform:translateX(3px); }
.fadeai-feature-icon { width:38px; height:38px; min-width:38px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1rem; }
.fadeai-feature h4 { font-size:0.9375rem; font-weight:700; margin-bottom:0.25rem; }
.fadeai-feature p { font-size:0.75rem; color:rgba(255,255,255,0.38); line-height:1.5; }
.fadeai-chat { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:16px; overflow:hidden; box-shadow:0 20px 48px rgba(0,0,0,0.2); }
.chat-header { padding:1.25rem 1.5rem; border-bottom:1px solid rgba(255,255,255,0.06); display:flex; align-items:center; gap:0.75rem; }
.chat-header-icon { width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg,#8b5cf6,#6d28d9); display:flex; align-items:center; justify-content:center; font-size:1rem; }
.chat-title { font-size:0.9375rem; font-weight:700; }
.chat-status { font-size:0.6875rem; color:#22c55e; font-weight:500; }
.chat-body { padding:1.5rem; display:flex; flex-direction:column; gap:1rem; }
.chat-msg { max-width:85%; padding:0.875rem 1.125rem; border-radius:14px; font-size:0.8125rem; line-height:1.6; }
.chat-msg.user { align-self:flex-end; background:#3b82f6; color:white; border-bottom-right-radius:4px; }
.chat-msg.ai { align-self:flex-start; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06); color:#8a8a9a; border-bottom-left-radius:4px; }
.chat-msg.ai strong { color:#f0f0f5; }
.chat-input { padding:1rem 1.5rem; border-top:1px solid rgba(255,255,255,0.06); display:flex; align-items:center; gap:0.75rem; }
.chat-input-field { flex:1; padding:0.65rem 1rem; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.06); border-radius:10px; color:#55556a; font-size:0.8125rem; }
.chat-send-btn { width:36px; height:36px; border-radius:10px; background:linear-gradient(135deg,#3b82f6,#2563eb); border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; color:white; font-size:0.875rem; }
@media(max-width:1024px) { .fadeai-layout{grid-template-columns:1fr;gap:3rem;} }
.fadeai-phone-showcase { display:flex; justify-content:center; margin-top:4rem; }

/* ===== STEPS ===== */
.steps-container { display:grid; grid-template-columns:repeat(4,1fr); gap:1.5rem; max-width:1100px; margin:0 auto; position:relative; }
.steps-container::before { content:''; position:absolute; top:44px; left:12%; right:12%; height:1px; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.1),rgba(255,255,255,0.1),transparent); }
.step-card { text-align:center; padding:2rem 1.25rem; position:relative; }
.step-number { width:52px; height:52px; border-radius:50%; background:#0d0d14; border:2px solid #3b82f6; display:flex; align-items:center; justify-content:center; margin:0 auto 1.5rem; font-family:'JetBrains Mono',monospace; font-size:1.125rem; font-weight:700; color:#3b82f6; position:relative; z-index:1; }
.step-card h4 { font-size:1.0625rem; font-weight:700; margin-bottom:0.5rem; }
.step-card p { font-size:0.8125rem; color:#8a8a9a; line-height:1.55; }
@media(max-width:1024px) { .steps-container{grid-template-columns:repeat(2,1fr);} .steps-container::before{display:none;} }
@media(max-width:768px) { .steps-container{grid-template-columns:1fr;gap:0.5rem;} }

/* ===== LEADERBOARD ===== */

/* ===== COMPAT ===== */
.community-content { max-width:760px; margin:0 auto; padding:0 clamp(1.5rem,5vw,4rem); }
.community-block { margin-bottom:2.5rem; }
.community-text { font-size:1rem; line-height:1.8; color:rgba(255,255,255,0.65); margin-bottom:1.25rem; }
.community-highlight { font-size:1.125rem; line-height:1.7; color:white; font-weight:600; padding:1.25rem 1.5rem; margin:1.5rem 0; border-left:3px solid #3b82f6; background:rgba(59,130,246,0.06); border-radius:0 10px 10px 0; }
.community-tagline { font-size:1.0625rem; line-height:1.7; color:rgba(255,255,255,0.8); font-weight:500; font-style:italic; margin-top:1.5rem; text-align:center; }
.community-why { background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.06); border-radius:16px; padding:2rem 2.25rem; margin-bottom:3rem; }
.community-why-title { font-size:1.375rem; font-weight:700; margin-bottom:1rem; color:white; }
/* Why Fade — full-screen scroll video (mirrors the hero) */
.whyfade-section { position:relative; height:200vh; background:#050507; }
.whyfade-pin { position:sticky; top:0; height:100vh; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; }
.whyfade-video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0; }
.whyfade-scrim { position:absolute; inset:0; z-index:1; pointer-events:none; background:radial-gradient(ellipse 82% 78% at 50% 50%, rgba(5,5,7,0.4) 0%, rgba(5,5,7,0.78) 60%, rgba(5,5,7,0.92) 100%); }
.whyfade-content { position:relative; z-index:2; max-width:680px; padding:0 clamp(1.5rem,5vw,3rem); will-change:opacity,transform; }
.whyfade-title { font-family:'Oswald',sans-serif; font-weight:700; text-transform:uppercase; letter-spacing:0.01em; font-size:clamp(2rem,5vw,3.25rem); line-height:1.02; margin:0.5rem 0 1.25rem; color:#fff; }
.whyfade-text { font-size:clamp(1rem,1.5vw,1.15rem); line-height:1.8; color:rgba(255,255,255,0.82); margin-bottom:1.25rem; }
.whyfade-text .accent { color:#3b82f6; }
.whyfade-text strong { color:#fff; font-weight:600; }
@media (prefers-reduced-motion: reduce) { .whyfade-section { height:auto; } .whyfade-pin { position:relative; } }
/* 16:9 film: show the full frame on portrait screens instead of cropping */
@media (max-aspect-ratio: 1/1) { .whyfade-video { object-fit:contain; background:#050507; } }
.sb-marquee-container { overflow:hidden; padding:2rem 0; mask-image:linear-gradient(to right, transparent, black 8%, black 92%, transparent); -webkit-mask-image:linear-gradient(to right, transparent, black 8%, black 92%, transparent); }
.marquee-track-wrapper { overflow:hidden; margin-bottom:1rem; }
.marquee-track { display:flex; gap:1rem; width:max-content; animation:marquee 30s linear infinite; }
.marquee-reverse { animation:marquee-rev 35s linear infinite; }
@keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
@keyframes marquee-rev { 0%{transform:translateX(-50%)} 100%{transform:translateX(0)} }
.sb-card { display:flex; align-items:center; gap:0.75rem; padding:0.75rem 1.25rem; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:16px; white-space:nowrap; transition:all 0.3s ease; flex-shrink:0; }
.sb-card:hover { background:rgba(255,255,255,0.07); border-color:rgba(255,255,255,0.15); transform:scale(1.04); }
.sb-name { font-size:0.9375rem; font-weight:600; color:rgba(255,255,255,0.85); }
.sb-stats-row { display:flex; justify-content:center; align-items:center; gap:2rem; padding:2.5rem 1.5rem 0; flex-wrap:wrap; }
.sb-stat-item { display:flex; flex-direction:column; align-items:center; gap:0.25rem; }
.sb-stat-num { font-size:1.5rem; font-weight:800; background:linear-gradient(135deg,#3b82f6,#8b5cf6); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
.sb-stat-label { font-size:0.75rem; color:rgba(255,255,255,0.45); text-transform:uppercase; letter-spacing:0.08em; font-weight:500; }
.sb-stat-divider { width:1px; height:40px; background:rgba(255,255,255,0.08); }
@media(max-width:640px) { .sb-stats-row{gap:1.25rem;} .sb-stat-num{font-size:1.25rem;} .sb-stat-divider{height:32px;} .sb-card{padding:0.6rem 1rem;} .sb-card img{width:44px;height:44px;} .sb-name{font-size:0.8125rem;} }
.sync-features { display:grid; grid-template-columns:repeat(3,1fr); gap:1.25rem; max-width:960px; margin:0 auto; padding:0 clamp(1.5rem,5vw,4rem); }
.sync-feature-card { padding:1.75rem 1.5rem; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:16px; transition:all 0.3s ease; }
.sync-feature-card:hover { background:rgba(255,255,255,0.06); border-color:rgba(59,130,246,0.2); transform:translateY(-4px); }
.sync-feature-icon { font-size:1.75rem; margin-bottom:0.75rem; }
.sync-feature-card h4 { font-size:1rem; font-weight:700; margin-bottom:0.5rem; color:white; }
.sync-feature-card p { font-size:0.8125rem; line-height:1.6; color:rgba(255,255,255,0.5); }
@media(max-width:768px) { .sync-features{grid-template-columns:1fr;} }

/* ===== CTA ===== */
.cta-section { position:relative; padding:100px clamp(1.5rem,5vw,4rem); text-align:center; overflow:hidden; background:#050507; }
.cta-section::before { content:''; position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:600px; height:400px; background:radial-gradient(circle,rgba(59,130,246,0.08) 0%,transparent 60%); filter:blur(80px); pointer-events:none; }
.cta-content { position:relative; z-index:1; }
.cta-section h2 { font-family:'Oswald',sans-serif; font-size:clamp(2.4rem,5vw,3.75rem); font-weight:700; letter-spacing:0.005em; text-transform:uppercase; margin-bottom:1rem; line-height:1.02; }
.cta-section p { font-size:1rem; color:rgba(255,255,255,0.4); margin-bottom:2rem; max-width:460px; margin-left:auto; margin-right:auto; line-height:1.6; }
.cta-actions { display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; }

/* ===== FOOTER ===== */
.footer { padding:48px clamp(1.5rem,5vw,4rem) 0; border-top:1px solid rgba(255,255,255,0.04); background:#08080d; }
.footer-content { max-width:1100px; margin:0 auto 2.5rem; display:grid; grid-template-columns:2fr repeat(3,1fr); gap:2.5rem; }
.footer-brand svg { margin-bottom:0.75rem; display:block; }
.footer-brand p { font-size:0.75rem; color:rgba(255,255,255,0.25); line-height:1.6; max-width:260px; }
.footer-col h5 { font-size:0.625rem; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; color:rgba(255,255,255,0.4); margin-bottom:1rem; }
.footer-col a { display:block; font-size:0.75rem; color:rgba(255,255,255,0.25); text-decoration:none; margin-bottom:0.625rem; transition:color 0.2s; }
.footer-col a:hover { color:#f0f0f5; }
.footer-bottom { max-width:1100px; margin:0 auto; padding:1.5rem 0; border-top:1px solid rgba(255,255,255,0.04); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem; }
.footer-bottom p { font-size:0.6875rem; color:rgba(255,255,255,0.2); }
.footer-socials { display:flex; gap:0.75rem; }
.footer-socials a { width:32px; height:32px; display:flex; align-items:center; justify-content:center; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); color:rgba(255,255,255,0.25); text-decoration:none; font-size:0.8125rem; transition:all 0.2s; }
.footer-socials a:hover { background:rgba(255,255,255,0.06); color:#f0f0f5; }
.disclaimer { text-align:center; padding:1.25rem 0; font-size:0.625rem; color:rgba(255,255,255,0.18); border-top:1px solid rgba(255,255,255,0.04); margin-top:1.5rem; line-height:1.6; }
@media(max-width:768px) { .footer-content{grid-template-columns:1fr 1fr;} }
@media(max-width:480px) { .footer-content{grid-template-columns:1fr;} }

/* hero landing: content fade-in + glass tabs */
.hero-video-scrim { transition:opacity 1.4s ease; }
.hero-content-wait { opacity:0 !important; pointer-events:none; }
.hero-content-wait .hero-tabs { animation:none; opacity:0; }
.hero-content-in { opacity:1 !important; transform:none !important; animation:heroIn 1.1s ease 0.05s both; }
@keyframes heroIn { from { opacity:0; transform:translateY(26px); } to { opacity:1; transform:none; } }
.hero-tabs { display:flex; gap:1rem; margin-top:1.9rem; justify-content:center; flex-wrap:wrap; animation:heroIn 0.9s ease 0.7s both; }
.glass-tab { display:inline-flex; align-items:center; gap:0.6rem; padding:1.05rem 2.3rem; border-radius:16px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.22); backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); color:#fff; font-family:'Inter',sans-serif; font-size:1.05rem; font-weight:600; cursor:pointer; text-decoration:none; transition:background 0.25s ease, transform 0.25s ease, border-color 0.25s ease; }
.glass-tab:hover { background:rgba(255,255,255,0.17); border-color:rgba(255,255,255,0.42); transform:translateY(-2px); }
.glass-arrow { opacity:0.7; transition:transform 0.25s ease; }
.glass-tab:hover .glass-arrow { transform:translateX(3px); }
@media(max-width:480px) { .hero-tabs{flex-direction:column; width:100%; max-width:320px; margin-left:auto; margin-right:auto;} .glass-tab{justify-content:center;} }
.hero-beta-link { display:inline-flex; align-items:center; gap:0.45rem; margin-top:1.15rem; font-family:'IBM Plex Mono',monospace; font-weight:700; font-size:0.78rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--slip-paper); text-decoration:none; border-bottom:1px solid rgba(244,242,234,0.45); padding-bottom:0.12rem; }
.hero-beta-link:hover { color:#fff; border-bottom-color:#fff; }

/* ===== Carbon slip tokens (source: shared/design-tokens.json · colors.slip) ===== */
:root {
  --slip-paper:#F4F2EA;
  --slip-paper-hi:#FBFAF5;
  --slip-carbon:#141412;
  --slip-soft:#6E6B60;
  --slip-line:rgba(20,20,18,0.16);
  --slip-tail:#2F52E0;
  --slip-fade:#D92D20;
  --slip-cash:#2E9E44;
}

/* Carbon hero: printed-slip UI over the brand video */
.hero-eyebrow { font-family:'IBM Plex Mono',monospace !important; font-weight:600; color:var(--slip-paper) !important; opacity:0.8; letter-spacing:0.32em !important; }
.hero-headline { font-family:'Anton',sans-serif !important; font-weight:400 !important; text-transform:uppercase; letter-spacing:0.015em !important; color:var(--slip-paper); }
.hero-headline .gradient-text { background:none !important; -webkit-background-clip:initial !important; background-clip:initial !important; -webkit-text-fill-color:var(--slip-paper) !important; color:var(--slip-paper); }
.hero-sub { font-family:'IBM Plex Mono',monospace !important; font-size:0.95rem !important; line-height:1.75 !important; color:rgba(244,242,234,0.75) !important; }
.store-badge { background:var(--slip-carbon) !important; border:1.5px solid var(--slip-paper) !important; border-radius:6px !important; box-shadow:3px 3px 0 rgba(0,0,0,0.4); }
.store-badge:hover { transform:translate(-1px,-1px); box-shadow:4px 4px 0 rgba(0,0,0,0.4); }
.store-badge-small, .store-badge-big { font-family:'IBM Plex Mono',monospace !important; }
.hero-tabs .glass-tab { font-family:'IBM Plex Mono',monospace; font-weight:700; text-transform:uppercase; letter-spacing:0.14em; font-size:0.9rem; border-radius:6px; backdrop-filter:none; -webkit-backdrop-filter:none; }
.hero-tabs button.glass-tab { background:var(--slip-paper); color:var(--slip-carbon); border:2px solid var(--slip-carbon); box-shadow:3px 3px 0 rgba(0,0,0,0.4); }
.hero-tabs button.glass-tab:hover { background:var(--slip-paper-hi); transform:translate(-1px,-1px); box-shadow:4px 4px 0 rgba(0,0,0,0.45); }
.hero-tabs a.glass-tab { background:transparent; color:var(--slip-paper); border:2px solid var(--slip-paper); box-shadow:3px 3px 0 rgba(0,0,0,0.3); }
.hero-tabs a.glass-tab:hover { background:rgba(244,242,234,0.12); transform:translate(-1px,-1px); box-shadow:4px 4px 0 rgba(0,0,0,0.35); }

/* ===== Carbon package: explored content prints on paper ===== */
.explore-intro { background:var(--slip-paper); text-align:center; padding:72px clamp(1.5rem,5vw,4rem) 40px; border-bottom:2px dashed var(--slip-line); }
.explore-intro-eyebrow { font-family:'IBM Plex Mono',monospace; font-size:0.72rem; font-weight:700; letter-spacing:0.28em; text-transform:uppercase; color:var(--slip-tail); margin-bottom:0.9rem; }
.explore-intro-title { font-family:'Anton',sans-serif; font-weight:400; text-transform:uppercase; font-size:clamp(2.4rem,6vw,4.2rem); line-height:1.02; color:var(--slip-carbon); letter-spacing:0.01em; }

#explore-start { background:var(--slip-paper); color:var(--slip-carbon); font-family:'IBM Plex Mono',monospace; }
#explore-start .carousel-section, #explore-start .phone-showcase-section, #explore-start .section-primary, #explore-start .section-dark { background:var(--slip-paper) !important; border-color:var(--slip-line) !important; }
#explore-start .features-intro-title, #explore-start .section-title, #explore-start .community-why-title { font-family:'Anton',sans-serif !important; font-weight:400 !important; color:var(--slip-carbon) !important; }
#explore-start .section-eyebrow, #explore-start .carousel-tab-eyebrow, #explore-start .fade-origin-label { font-family:'IBM Plex Mono',monospace !important; color:var(--slip-tail) !important; }
#explore-start .section-subtitle, #explore-start .big-text, #explore-start .step-card p, #explore-start .feature-card p, #explore-start .community-text { color:var(--slip-soft) !important; }
#explore-start .big-text strong, #explore-start .big-text.highlight, #explore-start .community-highlight { color:var(--slip-carbon) !important; }
#explore-start h3, #explore-start h4, #explore-start h5 { color:var(--slip-carbon); }
#explore-start .accent { color:var(--slip-tail) !important; }
#explore-start .feature-card, #explore-start .fadeai-feature, #explore-start .fade-origin, #explore-start .feature-visual, #explore-start .community-why, #explore-start .sb-card { background:var(--slip-paper-hi) !important; border:1.5px solid var(--slip-line) !important; border-radius:6px !important; box-shadow:none !important; }
#explore-start .mock-bet-card { background:var(--slip-paper) !important; border:1px solid var(--slip-line) !important; border-radius:4px !important; }
#explore-start .mock-name { color:var(--slip-carbon); }
#explore-start .carousel-tab { background:var(--slip-paper-hi); border:1.5px solid var(--slip-line); border-radius:4px; color:var(--slip-soft); font-family:'IBM Plex Mono',monospace; }
#explore-start .carousel-tab.active, #explore-start .carousel-tab[aria-selected="true"] { background:var(--slip-carbon) !important; color:var(--slip-paper) !important; border-color:var(--slip-carbon) !important; }
#explore-start .phone-feature-stat-title { color:var(--slip-carbon) !important; }
#explore-start .pf-primary-title { color:var(--slip-carbon) !important; }
#explore-start .phone-feature-stat-label, #explore-start .social-stat-label { color:var(--slip-soft) !important; font-family:'IBM Plex Mono',monospace; }
#explore-start .phone-feature-stat + .phone-feature-stat { border-top-color:var(--slip-line) !important; }
#explore-start .social-stat-divider { background:var(--slip-line) !important; }
#explore-start .social-stat-title { color:var(--slip-carbon); }
#explore-start .phone-showcase-section { background:var(--slip-paper) !important; }
#explore-start .phone-showcase-center::before { display:none; }
#explore-start .community-highlight { border-left:3px solid var(--slip-tail); background:var(--slip-paper-hi); }
#explore-start .steps-container::before { background:var(--slip-line); }
#explore-start .step-number { background:var(--slip-paper-hi); border:2px solid var(--slip-carbon); color:var(--slip-carbon); }
#explore-start .btn-primary { background:var(--slip-carbon); color:var(--slip-paper); border:2px solid var(--slip-carbon); border-radius:6px; font-family:'IBM Plex Mono',monospace; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; box-shadow:3px 3px 0 rgba(20,20,18,0.25); }
#explore-start .btn-primary:hover { transform:translate(-1px,-1px); box-shadow:4px 4px 0 rgba(20,20,18,0.3); }
#explore-start .btn-secondary { background:transparent; color:var(--slip-carbon); border:2px solid var(--slip-carbon); border-radius:6px; font-family:'IBM Plex Mono',monospace; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; }
#explore-start .sb-name { color:var(--slip-carbon); }
/* the Why Fade film stays carbon-dark like the hero */
#explore-start .whyfade-section { background:#050507 !important; }
#explore-start .whyfade-title { color:#fff !important; font-family:'Anton',sans-serif !important; font-weight:400 !important; }
#explore-start .whyfade-text { color:rgba(255,255,255,0.82) !important; font-family:'IBM Plex Mono',monospace; }
#explore-start .whyfade-text strong { color:#fff !important; }
/* why-fade text prints after the film */
.whyfade-after { background:var(--slip-paper); border-top:1.5px solid var(--slip-carbon); padding:72px clamp(1.5rem,5vw,4rem); text-align:center; }
.wf-after-in { max-width:720px; margin:0 auto; }
.wf-after-eyebrow { display:inline-block; font-family:'IBM Plex Mono',monospace; font-size:0.72rem; font-weight:700; letter-spacing:0.28em; text-transform:uppercase; color:var(--slip-tail); }
.wf-after-title { font-family:'Anton',sans-serif; font-weight:400; text-transform:uppercase; font-size:clamp(1.9rem,4.6vw,3rem); line-height:1.05; color:var(--slip-carbon); margin:0.7rem 0 1.25rem; }
.wf-after-text { font-family:'IBM Plex Mono',monospace; font-size:0.92rem; line-height:1.8; color:var(--slip-soft); margin-bottom:1.1rem; }
.wf-after-text strong { color:var(--slip-carbon); }

/* footer prints */
#explore-start .footer { background:var(--slip-paper-hi) !important; border-top:2px solid var(--slip-carbon) !important; color:var(--slip-carbon); }
#explore-start .footer a { color:var(--slip-soft); }
#explore-start .footer h5 { color:var(--slip-carbon); }
#explore-start .footer svg { fill:var(--slip-carbon); }
#explore-start .footer-bottom, #explore-start .disclaimer { color:var(--slip-soft) !important; border-color:var(--slip-line) !important; }

/* ===== Desktop type scale: browser text was too small ===== */
@media (min-width: 900px) {
  .hero-sub { font-size:1.2rem !important; max-width:640px; }
  .hero-eyebrow { font-size:1.05rem; }
  .hero-tabs .glass-tab { font-size:1.02rem; padding:1.15rem 2.6rem; }
  .store-badge-big { font-size:1.2rem; }
  .store-badge-small { font-size:0.68rem; }
  .features-intro + .carousel-tabs .carousel-tab, .carousel-tab { font-size:0.85rem !important; padding:0.7rem 1.7rem; }
  .carousel-tab-eyebrow { font-size:0.8rem; }
  .section-subtitle { font-size:1.08rem !important; }
  .big-text { font-size:1.25rem !important; }
  .phone-feature-stat-title { font-size:1.35rem !important; }
  .pf-primary-title { font-size:2.1rem !important; }
  .phone-feature-stat-label { font-size:0.82rem !important; }
  .social-stat-title { font-size:1.8rem; }
  .social-stat-label { font-size:0.85rem; }
  .feature-card h3 { font-size:1.3rem; }
  .feature-card p { font-size:1rem; }
  .fadeai-feature h4 { font-size:1.1rem; }
  .fadeai-feature p { font-size:0.95rem; }
  .community-text { font-size:1.15rem; }
  .community-highlight { font-size:1.3rem; }
  .wf-after-text { font-size:1.1rem; }
  .step-card h4 { font-size:1.25rem; }
  .step-card p { font-size:0.98rem !important; }
  .step-number { width:60px; height:60px; font-size:1.3rem; }
  .btn-primary, .btn-secondary { font-size:1.05rem; padding:0.9rem 2.1rem; }
  .footer-col a, .footer-col h5, .footer-bottom, .disclaimer { font-size:0.9rem !important; }
  .sb-name { font-size:1rem; }
}
      `}</style>

      <Nav />
      <Hero onExplore={handleExplore} />
      {explored && (
        <div id="explore-start">
          <FeatureCarousel />
          <Compatibility />
          <WhyFade />

          <Footer />
        </div>
      )}
    </>
  );
}
