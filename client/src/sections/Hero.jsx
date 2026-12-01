import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import {
  FaGithub, FaLinkedin, FaTwitter, FaYoutube, FaInstagram,
  FaArrowRight, FaDownload, FaReact, FaNodeJs, FaPython,
  FaChevronDown, FaDatabase, FaCloudUploadAlt, FaTerminal, FaCode
} from 'react-icons/fa';
import { SiExpress, SiMongodb } from 'react-icons/si';
import Button from '../components/ui/Button';
import { personalInfo } from '../data/data';
import useReducedMotionSafe from '../hooks/useReducedMotionSafe';

const heroTechnologies = [
  { name: 'React', icon: <FaReact />, color: '#61DAFB', glow: 'rgba(97, 218, 251, 0.25)' },
  { name: 'Node.js', icon: <FaNodeJs />, color: '#339933', glow: 'rgba(51, 153, 51, 0.25)' },
  { name: 'Express.js', icon: <SiExpress />, color: '#F3F4F6', glow: 'rgba(243, 244, 246, 0.2)' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248', glow: 'rgba(71, 162, 72, 0.25)' },
  { name: 'Python', icon: <FaPython />, color: '#3776AB', glow: 'rgba(55, 118, 171, 0.28)' },
];

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const portraitStageRef = useRef(null);
  const geoFrameRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Subtle parallax motion values for portrait depth
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const backdropX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const backdropY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  // 1. Mouse-follow lighting + subtle parallax
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      container.style.setProperty('--mouse-x', `${x}px`);
      container.style.setProperty('--mouse-y', `${y}px`);

      if (!prefersReducedMotion && window.innerWidth > 992) {
        pointerX.set(x / rect.width - 0.5);
        pointerY.set(y / rect.height - 0.5);
      }
    };

    const handleMouseLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, pointerX, pointerY]);

  // 2. GSAP cinematic entrance for geometric backdrop & portrait
  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (geoFrameRef.current) {
        gsap.fromTo(
          geoFrameRef.current,
          { opacity: 0, scale: 0.9, rotation: -6 },
          { opacity: 1, scale: 1, rotation: 0, duration: 1.15, ease: 'power3.out', delay: 0.15 }
        );
      }
      if (portraitStageRef.current) {
        gsap.fromTo(
          portraitStageRef.current,
          { opacity: 0, y: 28, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 1.05, ease: 'power3.out', delay: 0.25 }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // 3. Atmospheric floating particles & subtle geometric constellations canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particleCount = Math.min(42, Math.max(16, Math.floor(width / 34)));
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24 - 0.06,
      radius: Math.random() * 1.5 + 0.5,
      color:
        i % 3 === 0
          ? 'rgba(245, 166, 35, 0.35)'
          : i % 3 === 1
          ? 'rgba(192, 132, 252, 0.32)'
          : 'rgba(255, 255, 255, 0.24)',
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      ctx.strokeStyle = 'rgba(192, 132, 252, 0.035)';
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = useReducedMotionSafe({
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  });

  const handleScrollTo = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      const top = selector === '#home' ? 0 : Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
      if (window.lenis) {
        window.lenis.scrollTo(top);
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const nameWords = ['Kayas', 'Mishra'];

  const terminalCommands = [
    'npm run deploy --prod',
    'git push origin main',
    'node server.js --ready',
  ];
  const [termIdx, setTermIdx] = useState(0);
  const [typedCmd, setTypedCmd] = useState(
    prefersReducedMotion ? terminalCommands[0] : ''
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    const full = terminalCommands[termIdx];
    let charIdx = 0;
    let pauseTimer;
    const typeTimer = setInterval(() => {
      charIdx += 1;
      setTypedCmd(full.slice(0, charIdx));
      if (charIdx >= full.length) {
        clearInterval(typeTimer);
        pauseTimer = setTimeout(() => {
          setTermIdx((i) => (i + 1) % terminalCommands.length);
        }, 2000);
      }
    }, 65);
    return () => {
      clearInterval(typeTimer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [termIdx, prefersReducedMotion]);

  const contribGrid = [
    1, 3, 2, 4, 1, 2, 3,
    2, 4, 3, 2, 4, 3, 1,
    1, 2, 4, 3, 2, 4, 2,
    3, 1, 2, 4, 3, 2, 4,
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="spotlight-container hero-cinematic-section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: '#020205',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 72% 40%, rgba(139, 92, 246, 0.09) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 20% 75%, rgba(245, 166, 35, 0.06) 0%, transparent 60%)',
        padding: '108px 0 64px 0',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      {/* Visual System Overlays */}
      <div className="grid-overlay" />
      <div className="spotlight-bg" />

      {/* Atmospheric Particles Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Subtle Volumetric Depth Glows */}
      <div
        className="glow-blob blob-navy float-1"
        style={{ top: '6%', right: '12%', opacity: 0.42, width: '560px', height: '560px' }}
      />
      <div
        className="glow-blob blob-purple float-2"
        style={{ top: '28%', right: '4%', opacity: 0.32 }}
      />
      <div
        className="glow-blob blob-gold float-1"
        style={{ bottom: '8%', left: '4%', opacity: 0.14, width: '420px', height: '420px' }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="hero-cinematic-grid">
          {/* ── LEFT COLUMN: CINEMATIC INTRODUCTION ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hero-left-col"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              textAlign: 'left',
              minWidth: 0,
              width: '100%',
            }}
          >
            {/* Availability Badge */}
            <motion.div variants={itemVariants} className="hero-badge-wrap" style={{ marginBottom: '1.5rem' }}>
              <span className="hero-availability-pill">
                <span className="hero-availability-dot" />
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={itemVariants} className="hero-main-headline">
              <span className="hero-headline-prefix">Hi, I&apos;m </span>
              <span className="hero-headline-name">
                {nameWords.map((word, idx) => (
                  <motion.span
                    key={word}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.25 + idx * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ display: 'inline-block', marginRight: idx === 0 ? '0.28em' : 0 }}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            {/* Professional Designation */}
            <motion.div variants={itemVariants} className="hero-designation-wrap">
              <span className="hero-designation-text">{personalInfo.role}</span>
            </motion.div>

            {/* Editorial Description */}
            <motion.p variants={itemVariants} className="hero-editorial-desc">
              I build scalable, real-world web applications that blend{' '}
              <span style={{ color: '#FFFFFF', fontWeight: '600' }}>engineering precision</span> with{' '}
              <span style={{ color: '#F5A623', fontWeight: '600' }}>thoughtful, user-centric design</span>.
            </motion.p>

            {/* Interactive Technology Stack */}
            <motion.div variants={itemVariants} className="hero-tech-dock">
              {heroTechnologies.map((tech) => (
                <motion.div
                  key={tech.name}
                  whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="hero-tech-tile"
                  style={{ '--tech-glow': tech.glow }}
                >
                  <span className="hero-tech-icon" style={{ color: tech.color }}>
                    {tech.icon}
                  </span>
                  <span className="hero-tech-label">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="hero-buttons-container">
              <Button
                variant="primary"
                onClick={(e) => handleScrollTo(e, '#projects')}
                style={{
                  borderRadius: '999px',
                  padding: '0.85rem 1.9rem',
                  background: 'linear-gradient(135deg, #F5A623 0%, #fbbf24 100%)',
                  boxShadow: '0 8px 28px rgba(245, 166, 35, 0.35)',
                }}
              >
                View My Work <FaArrowRight style={{ fontSize: '0.82rem' }} />
              </Button>

              <a href="/Resume (Kayas Mishra).pdf" download style={{ display: 'inline-block' }}>
                <Button
                  variant="secondary"
                  style={{
                    borderRadius: '999px',
                    padding: '0.85rem 1.85rem',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    backgroundColor: 'rgba(13, 18, 32, 0.65)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <FaDownload style={{ fontSize: '0.8rem', color: '#F5A623' }} /> Download Resume
                </Button>
              </a>
            </motion.div>

            {/* Social Links Row */}
            <motion.div variants={itemVariants} className="hero-social-row">
              <span className="hero-follow-label">FOLLOW ME:</span>
              <div className="hero-social-icons">
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hero-social-link">
                  <FaLinkedin />
                </a>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hero-social-link">
                  <FaGithub />
                </a>
                <a href={personalInfo.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hero-social-link">
                  <FaInstagram />
                </a>
                <a href={personalInfo.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hero-social-link">
                  <FaYoutube />
                </a>
                <a href={personalInfo.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="hero-social-link">
                  <FaTwitter />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: DOMINANT EDITORIAL PORTRAIT + FLOATING TECH ENVIRONMENT ── */}
          <div className="hero-portrait-column">
            {/* Ambient Rim & Geometric Backdrop (Parallax Layer) */}
            <motion.div
              ref={geoFrameRef}
              className="hero-geo-backdrop"
              style={prefersReducedMotion ? undefined : { x: backdropX, y: backdropY }}
            >
              <div className="hero-geo-panel" />
              <div className="hero-geo-panel-accent" />
              <div className="hero-portrait-ambient-glow" />

              {/* Subtle Glowing API Connection Lines */}
              <svg className="hero-connection-svg" viewBox="0 0 500 540" fill="none" aria-hidden="true">
                <path
                  d="M70 115 C 160 85, 220 155, 255 215"
                  stroke="url(#heroGoldPurple)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M425 140 C 350 180, 315 225, 275 265"
                  stroke="url(#heroGoldPurple)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M85 395 C 165 375, 215 340, 248 310"
                  stroke="url(#heroPurpleGold)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <circle cx="70" cy="115" r="3.5" fill="#F5A623" />
                <circle cx="425" cy="140" r="3.5" fill="#C084FC" />
                <circle cx="85" cy="395" r="3.5" fill="#F5A623" />
                <defs>
                  <linearGradient id="heroGoldPurple" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(245, 166, 35, 0.55)" />
                    <stop offset="100%" stopColor="rgba(192, 132, 252, 0.2)" />
                  </linearGradient>
                  <linearGradient id="heroPurpleGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(192, 132, 252, 0.55)" />
                    <stop offset="100%" stopColor="rgba(245, 166, 35, 0.2)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Card 1: Animated Code Editor (Top-Left) */}
              <div className="hero-float-panel hero-panel-editor">
                <div className="hero-mini-dots">
                  <span style={{ background: '#F5A623' }} />
                  <span style={{ background: '#C084FC' }} />
                  <span style={{ background: 'rgba(255,255,255,0.22)' }} />
                  <span className="hero-mini-title">app.tsx</span>
                </div>
                <div className="hero-code-lines">
                  <div>
                    <span style={{ color: '#C084FC' }}>const</span>{' '}
                    <span style={{ color: '#FFFFFF' }}>engineer</span>{' '}
                    <span style={{ color: '#F5A623' }}>=</span>{' '}
                    <span style={{ color: '#FDE68A' }}>&apos;Kayas&apos;</span>;
                  </div>
                  <div>
                    <span style={{ color: '#C084FC' }}>await</span>{' '}
                    <span style={{ color: '#F5A623' }}>build</span>(
                    <span style={{ color: 'rgba(255,255,255,0.8)' }}>scale</span>);
                  </div>
                </div>
              </div>

              {/* Floating Card 2: Terminal Typing Window (Top-Right) */}
              <div className="hero-float-panel hero-panel-terminal">
                <div className="hero-mini-dots">
                  <FaTerminal style={{ color: '#F5A623', fontSize: '0.65rem' }} />
                  <span className="hero-mini-title">zsh</span>
                </div>
                <div className="hero-term-line">
                  <span style={{ color: '#F5A623' }}>$</span>{' '}
                  <span>{typedCmd}</span>
                  <span className="hero-term-cursor" />
                </div>
                <div className="hero-term-status">✓ production ready</div>
              </div>

              {/* Floating Card 3: GitHub-Style Contribution Grid (Mid-Right) */}
              <div className="hero-float-panel hero-panel-contrib">
                <div className="hero-contrib-head">
                  <FaCode style={{ color: '#C084FC', fontSize: '0.7rem' }} />
                  <span>COMMITS</span>
                </div>
                <div className="hero-contrib-grid">
                  {contribGrid.map((lvl, idx) => (
                    <span key={idx} className={`hero-contrib-cell lvl-${lvl}`} />
                  ))}
                </div>
              </div>

              {/* Floating Card 4: Database & Cloud Data-Flow (Bottom-Left) */}
              <div className="hero-float-panel hero-panel-infra">
                <div className="hero-infra-row">
                  <FaDatabase style={{ color: '#F5A623', fontSize: '0.82rem' }} />
                  <span className="hero-infra-label">MongoDB</span>
                  <span className="hero-infra-sep">·</span>
                  <FaCloudUploadAlt style={{ color: '#C084FC', fontSize: '0.9rem' }} />
                  <span className="hero-infra-label">Cloud</span>
                </div>
                <div className="hero-dataflow-track">
                  <div className="hero-dataflow-pulse" />
                </div>
              </div>

              {/* Floating Interactive Tech Pills */}
              <div className="hero-float-badge hero-badge-react">
                <FaReact style={{ color: '#61DAFB' }} />
                <span>React</span>
              </div>
              <div className="hero-float-badge hero-badge-node">
                <FaNodeJs style={{ color: '#339933' }} />
                <span>Node.js</span>
              </div>
            </motion.div>

            {/* Dominant Editorial Portrait Stage (Foreground, extends past panels) */}
            <motion.div
              ref={portraitStageRef}
              className="hero-portrait-stage"
              style={prefersReducedMotion ? undefined : { x: portraitX, y: portraitY }}
            >
              <img
                src="/Portfolio_Img.png"
                alt={personalInfo.name}
                loading="eager"
                decoding="async"
                className="hero-portrait-img"
              />
              {/* Subtle Bottom Atmospheric Integration Scrim */}
              <div className="hero-portrait-scrim" />
            </motion.div>
          </div>
        </div>

        {/* Bottom-Right Subtle Scroll Cue (Desktop) */}
        <motion.a
          href="#about"
          onClick={(e) => handleScrollTo(e, '#about')}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="hero-scroll-cue"
        >
          <span>Scroll to Explore</span>
          <FaChevronDown className="hero-scroll-chevron" />
        </motion.a>
      </div>

      <style>{`
        .hero-cinematic-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 3.5rem;
          align-items: center;
        }

        .hero-availability-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.45rem 1.15rem;
          border-radius: 999px;
          background: rgba(245, 166, 35, 0.08);
          border: 1px solid rgba(245, 166, 35, 0.28);
          color: var(--accent-gold);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          box-shadow: 0 0 24px rgba(245, 166, 35, 0.08);
        }

        .hero-availability-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #22c55e;
          box-shadow: 0 0 8px #22c55e;
          animation: hero-dot-pulse 2.2s infinite ease-in-out;
        }

        @keyframes hero-dot-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.65; }
        }

        .hero-main-headline {
          font-family: var(--font-display);
          font-size: clamp(2.45rem, 4.4vw, 4.25rem);
          font-weight: 900;
          line-height: 1.06;
          letter-spacing: -0.035em;
          margin: 0 0 0.75rem 0;
          color: #FFFFFF;
        }

        .hero-headline-prefix {
          color: #FFFFFF;
        }

        .hero-headline-name {
          background: linear-gradient(135deg, #FFFFFF 0%, #F5A623 48%, #C084FC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }

        .hero-designation-wrap {
          margin-bottom: 1.25rem;
        }

        .hero-designation-text {
          font-family: var(--font-display);
          font-size: clamp(1.15rem, 1.5vw, 1.55rem);
          font-weight: 600;
          color: rgba(255, 255, 255, 0.88);
          letter-spacing: -0.015em;
        }

        .hero-editorial-desc {
          font-size: clamp(0.98rem, 0.25vw + 0.95rem, 1.12rem);
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.72;
          max-width: 540px;
          margin: 0 0 1.85rem 0;
          padding-left: 1rem;
          border-left: 2.5px solid var(--accent-gold);
        }

        .hero-tech-dock {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 2rem;
          width: 100%;
        }

        .hero-tech-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          min-width: 82px;
          padding: 0.72rem 0.85rem;
          border-radius: 14px;
          background: linear-gradient(145deg, rgba(20, 26, 45, 0.75) 0%, rgba(10, 14, 24, 0.88) 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06);
          cursor: default;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .hero-tech-tile:hover {
          border-color: rgba(245, 166, 35, 0.4);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px var(--tech-glow, rgba(245, 166, 35, 0.2));
        }

        .hero-tech-icon {
          font-size: 1.35rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-tech-label {
          font-size: 0.73rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.85);
          letter-spacing: 0.01em;
        }

        .hero-buttons-container {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .hero-social-row {
          display: flex;
          align-items: center;
          gap: 1.1rem;
        }

        .hero-follow-label {
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.42);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 700;
          font-family: var(--font-display);
          white-space: nowrap;
        }

        .hero-social-icons {
          display: flex;
          gap: 0.75rem;
        }

        .hero-social-link {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.55);
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(255, 255, 255, 0.03);
        }

        .hero-social-link:hover {
          color: var(--accent-gold);
          border-color: rgba(245, 166, 35, 0.45);
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(245, 166, 35, 0.2);
        }

        /* ── RIGHT COLUMN: DOMINANT EDITORIAL PORTRAIT + TECH ENVIRONMENT ── */
        .hero-portrait-column {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          width: 100%;
          min-height: 580px;
          overflow: visible;
        }

        .hero-geo-backdrop {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 2;
        }

        .hero-geo-panel {
          position: absolute;
          width: min(82%, 410px);
          height: 76%;
          bottom: 5%;
          border-radius: 28px;
          transform: rotate(-4deg) skewY(-2deg);
          background: linear-gradient(155deg, rgba(139, 92, 246, 0.14) 0%, rgba(11, 15, 25, 0.65) 55%, rgba(245, 166, 35, 0.12) 100%);
          border: 1px solid rgba(245, 166, 35, 0.35);
          box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.75),
            0 0 40px rgba(245, 166, 35, 0.12),
            inset 0 0 30px rgba(139, 92, 246, 0.1);
        }

        .hero-geo-panel-accent {
          position: absolute;
          width: min(78%, 390px);
          height: 72%;
          bottom: 8%;
          border-radius: 26px;
          transform: rotate(3deg);
          border: 1px solid rgba(192, 132, 252, 0.28);
          pointer-events: none;
        }

        .hero-portrait-ambient-glow {
          position: absolute;
          width: 92%;
          height: 78%;
          bottom: 4%;
          background: radial-gradient(circle at 50% 42%, rgba(245, 166, 35, 0.26) 0%, rgba(139, 92, 246, 0.22) 48%, transparent 76%);
          filter: blur(55px);
          z-index: 0;
        }

        .hero-connection-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
          opacity: 0.75;
        }

        .hero-float-panel {
          position: absolute;
          z-index: 4;
          background: rgba(10, 13, 24, 0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(245, 166, 35, 0.24);
          border-radius: 14px;
          padding: 0.65rem 0.85rem;
          box-shadow: 0 14px 35px rgba(0, 0, 0, 0.65), 0 0 18px rgba(139, 92, 246, 0.1);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          pointer-events: none;
        }

        @keyframes hero-float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        .hero-panel-editor {
          top: 7%;
          left: -4%;
          min-width: 185px;
          animation: hero-float-slow 6.5s infinite ease-in-out;
        }

        .hero-panel-terminal {
          top: 10%;
          right: -4%;
          min-width: 175px;
          border-color: rgba(192, 132, 252, 0.3);
          animation: hero-float-slow 7.2s infinite ease-in-out 0.8s;
        }

        .hero-panel-contrib {
          top: 44%;
          right: -6%;
          padding: 0.6rem 0.75rem;
          animation: hero-float-slow 8s infinite ease-in-out 0.4s;
        }

        .hero-panel-infra {
          bottom: 14%;
          left: -6%;
          min-width: 165px;
          border-color: rgba(192, 132, 252, 0.28);
          animation: hero-float-slow 7s infinite ease-in-out 1.2s;
        }

        .hero-mini-dots {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 0.45rem;
        }

        .hero-mini-dots > span:not(.hero-mini-title) {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          display: inline-block;
        }

        .hero-mini-title {
          margin-left: auto;
          font-size: 0.62rem;
          color: rgba(255, 255, 255, 0.42);
        }

        .hero-code-lines {
          font-size: 0.68rem;
          line-height: 1.55;
          white-space: nowrap;
        }

        .hero-term-line {
          font-size: 0.68rem;
          color: #F8FAFC;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          white-space: nowrap;
        }

        .hero-term-cursor {
          width: 6px;
          height: 11px;
          background: #F5A623;
          display: inline-block;
          animation: hero-blink 1s step-end infinite;
        }

        @keyframes hero-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .hero-term-status {
          margin-top: 0.25rem;
          font-size: 0.62rem;
          color: #34D399;
        }

        .hero-contrib-head {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 0.4rem;
        }

        .hero-contrib-grid {
          display: grid;
          grid-template-columns: repeat(7, 9px);
          gap: 3px;
        }

        .hero-contrib-cell {
          width: 9px;
          height: 9px;
          border-radius: 2px;
        }
        .hero-contrib-cell.lvl-1 { background: rgba(255, 255, 255, 0.07); }
        .hero-contrib-cell.lvl-2 { background: rgba(192, 132, 252, 0.45); }
        .hero-contrib-cell.lvl-3 { background: rgba(245, 166, 35, 0.55); }
        .hero-contrib-cell.lvl-4 { background: #F5A623; box-shadow: 0 0 6px rgba(245, 166, 35, 0.45); }

        .hero-infra-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.68rem;
          color: #FFFFFF;
          font-weight: 600;
          margin-bottom: 0.45rem;
        }

        .hero-infra-sep {
          color: rgba(255, 255, 255, 0.35);
        }

        .hero-dataflow-track {
          width: 100%;
          height: 4px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
          position: relative;
        }

        .hero-dataflow-pulse {
          width: 45%;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #F5A623, #C084FC);
          animation: hero-dataflow-slide 2.4s infinite ease-in-out;
        }

        @keyframes hero-dataflow-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(240%); }
        }

        .hero-float-badge {
          position: absolute;
          z-index: 5;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.42rem 0.8rem;
          border-radius: 999px;
          background: rgba(11, 15, 25, 0.85);
          border: 1px solid rgba(245, 166, 35, 0.28);
          color: #FFFFFF;
          font-size: 0.75rem;
          font-weight: 700;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55);
          pointer-events: auto;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .hero-float-badge:hover {
          transform: translateY(-3px) scale(1.06);
          border-color: #F5A623;
        }

        .hero-badge-react {
          top: 34%;
          left: -5%;
          animation: hero-float-slow 6s infinite ease-in-out 0.3s;
        }

        .hero-badge-node {
          bottom: 18%;
          right: -2%;
          border-color: rgba(192, 132, 252, 0.35);
          animation: hero-float-slow 6.8s infinite ease-in-out 1s;
        }

        .hero-portrait-stage {
          position: relative;
          z-index: 8;
          width: min(100%, 560px);
          height: clamp(540px, 68vh, 650px);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: visible;
        }

        .hero-portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          filter:
            contrast(1.05)
            saturate(1.04)
            drop-shadow(-14px 0 26px rgba(245, 166, 35, 0.26))
            drop-shadow(14px -6px 28px rgba(139, 92, 246, 0.28));
          -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 74%, rgba(0, 0, 0, 0) 100%);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 1) 74%, rgba(0, 0, 0, 0) 100%);
        }

        .hero-portrait-scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(to top, #020205 0%, rgba(2, 2, 5, 0.42) 22%, transparent 48%);
        }

        .hero-scroll-cue {
          position: absolute;
          right: 2rem;
          bottom: 0.25rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(11, 15, 25, 0.55);
          backdrop-filter: blur(10px);
          transition: var(--transition-fast);
          z-index: 6;
        }

        .hero-scroll-cue:hover {
          color: var(--accent-gold);
          border-color: rgba(245, 166, 35, 0.35);
        }

        .hero-scroll-chevron {
          font-size: 0.7rem;
          animation: hero-chevron-bob 2s infinite ease-in-out;
        }

        @keyframes hero-chevron-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }

        /* ── TABLET (<= 992px) ── */
        @media (max-width: 992px) {
          .hero-cinematic-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
            text-align: center;
          }
          .hero-left-col {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-editorial-desc {
            padding-left: 0;
            border-left: none;
            margin-left: auto;
            margin-right: auto;
          }
          .hero-tech-dock {
            justify-content: center;
          }
          .hero-buttons-container {
            justify-content: center;
          }
          .hero-portrait-column {
            min-height: 460px;
          }
          .hero-portrait-stage {
            width: min(92vw, 450px);
            height: 460px;
          }
          .hero-panel-editor { left: 0; }
          .hero-panel-terminal { right: 0; }
          .hero-panel-contrib { right: 0; }
          .hero-panel-infra { left: 0; }
          .hero-badge-react { left: 2%; }
          .hero-badge-node { right: 2%; }
          .hero-scroll-cue {
            display: none;
          }
        }

        /* ── MOBILE (<= 768px) ── */
        @media (max-width: 768px) {
          .hero-cinematic-section {
            min-height: auto !important;
            padding: 88px 0 42px 0 !important;
          }
          .hero-cinematic-grid {
            gap: 2rem !important;
          }
          .hero-badge-wrap {
            margin-bottom: 1rem !important;
          }
          .hero-availability-pill {
            font-size: 0.65rem;
            padding: 0.38rem 0.9rem;
            letter-spacing: 0.08em;
          }
          .hero-main-headline {
            font-size: clamp(2rem, 8.2vw, 2.7rem);
            margin-bottom: 0.5rem;
          }
          .hero-designation-wrap {
            margin-bottom: 0.9rem;
          }
          .hero-designation-text {
            font-size: 1.05rem;
          }
          .hero-editorial-desc {
            font-size: 0.94rem;
            line-height: 1.65;
            margin-bottom: 1.35rem;
          }
          .hero-tech-dock {
            gap: 0.5rem;
            margin-bottom: 1.4rem;
          }
          .hero-tech-tile {
            min-width: 66px;
            padding: 0.55rem 0.65rem;
            border-radius: 12px;
            flex: 1 1 calc(30% - 0.5rem);
            max-width: 105px;
          }
          .hero-tech-icon {
            font-size: 1.15rem;
          }
          .hero-tech-label {
            font-size: 0.68rem;
          }
          .hero-buttons-container {
            flex-direction: column;
            align-items: stretch;
            width: 100%;
            gap: 0.75rem;
            margin-bottom: 1.35rem;
          }
          .hero-buttons-container > a,
          .hero-buttons-container button {
            width: 100% !important;
            justify-content: center !important;
          }
          .hero-social-row {
            flex-direction: column;
            gap: 0.6rem;
          }
          .hero-portrait-column {
            min-height: 400px;
          }
          .hero-portrait-stage {
            width: min(92vw, 390px);
            height: 410px;
          }
          .hero-geo-panel {
            width: min(82vw, 310px);
            height: 80%;
          }
          .hero-geo-panel-accent {
            width: min(78vw, 295px);
            height: 76%;
          }
          .hero-panel-contrib,
          .hero-panel-infra,
          .hero-connection-svg {
            display: none;
          }
          .hero-panel-editor {
            top: 4%;
            left: 0;
            min-width: 145px;
            padding: 0.45rem 0.6rem;
          }
          .hero-panel-terminal {
            top: 8%;
            right: 0;
            min-width: 145px;
            padding: 0.45rem 0.6rem;
          }
          .hero-code-lines,
          .hero-term-line {
            font-size: 0.58rem;
          }
          .hero-badge-react {
            top: 38%;
            left: 0;
            font-size: 0.68rem;
            padding: 0.32rem 0.6rem;
          }
          .hero-badge-node {
            bottom: 16%;
            right: 0;
            font-size: 0.68rem;
            padding: 0.32rem 0.6rem;
          }
        }
      `}</style>
    </section>
  );
}
