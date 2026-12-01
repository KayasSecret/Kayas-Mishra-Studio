import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import gsap from 'gsap';
import {
  FaMapMarkerAlt, FaEnvelope, FaCopy, FaCheck,
  FaTerminal, FaLayerGroup, FaShieldAlt, FaGlobe
} from 'react-icons/fa';
import { personalInfo, projects, skills, experience } from '../data/data';
import useReducedMotionSafe from '../hooks/useReducedMotionSafe';

function AnimatedCounter({ end, suffix = '', duration = 1200, reducedMotion = false }) {
  const [displayValue, setDisplayValue] = useState(reducedMotion ? end : 0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(end);
      return;
    }
    if (!inView) return;

    let rafId;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * end));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, end, duration, reducedMotion]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function About() {
  const [copied, setCopied] = useState(false);
  const [isTouchOrMobile, setIsTouchOrMobile] = useState(false);

  const sectionRef = useRef(null);
  const idCardRef = useRef(null);
  const portraitRef = useRef(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const totalSkillsCount = Object.values(skills).reduce((acc, list) => acc + list.length, 0);

  useEffect(() => {
    const checkViewport = () => setIsTouchOrMobile(window.innerWidth <= 992);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Desktop-only subtle 3D tilt & cursor-follow ambient reflection
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleCardMouseMove = (e) => {
    if (isTouchOrMobile || prefersReducedMotion || !idCardRef.current) return;
    const rect = idCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    idCardRef.current.style.setProperty('--id-glow-x', `${e.clientX - rect.left}px`);
    idCardRef.current.style.setProperty('--id-glow-y', `${e.clientY - rect.top}px`);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // GSAP subtle portrait reveal
  useEffect(() => {
    if (prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { opacity: 0, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', delay: 0.15 }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.09 },
    },
  };

  const itemVariants = useReducedMotionSafe({
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  });

  const metricCards = [
    { label: 'Projects Built', value: 5, suffix: '+', sub: `${projects.length} Featured` },
    { label: 'Technologies', value: totalSkillsCount, suffix: '', sub: `${Object.keys(skills).length} Domains` },
    { label: 'Months Exp.', value: 10, suffix: '+', sub: `${experience.length} Roles` },
    { label: 'Dedication', value: 100, suffix: '%', sub: 'Production Focus' },
  ];

  const signalRows = [
    { key: 'Current Role', value: personalInfo.role, accent: '#FFFFFF' },
    { key: 'Specialization', value: 'MERN Stack & Scalable Web Apps', accent: 'var(--accent-gold)' },
    { key: 'Ecosystem', value: 'React · Node.js · Express · MongoDB', accent: '#C084FC' },
    { key: 'Availability', value: 'Open to Opportunities', accent: '#34D399', live: true },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="id-about-section"
      style={{
        padding: '18px 0 24px 0',
        backgroundColor: 'var(--bg-primary)',
        backgroundImage:
          'radial-gradient(ellipse 70% 50% at 15% 25%, rgba(245, 166, 35, 0.05) 0%, transparent 65%), radial-gradient(ellipse 65% 50% at 85% 75%, rgba(139, 92, 246, 0.07) 0%, transparent 60%)',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* ── Dashboard Header ── */}
          <motion.div variants={itemVariants} className="id-section-header">
            <span className="id-eyebrow">
              <span style={{ color: '#C084FC' }}>✦</span> INTRODUCTION <span style={{ color: '#C084FC' }}>✦</span>
            </span>
            <h2 className="id-section-title">
              Digital Identity <span className="id-title-accent">Dashboard</span>
            </h2>
          </motion.div>

          {/* ── Main Two-Column Composition ── */}
          <div className="id-dashboard-grid">
            {/* ═══════════════════════════════════════════════════════════
                LEFT PANEL: BLACK & GOLD DEVELOPER IDENTITY CARD
               ═══════════════════════════════════════════════════════════ */}
            <motion.div variants={itemVariants} className="id-left-col">
              <motion.div
                ref={idCardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={
                  isTouchOrMobile || prefersReducedMotion
                    ? undefined
                    : { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }
                }
                className="id-card-shell"
              >
                {/* Top gold-to-purple hairline */}
                <div className="id-card-top-accent" />

                {/* Cursor-follow warm reflection */}
                <div className="id-card-sheen" />

                {/* Subtle warm shimmer sweep */}
                {!prefersReducedMotion && <div className="id-scan-line" />}

                {/* Card Top Header */}
                <div className="id-card-topbar">
                  <div className="id-card-code">
                    <FaShieldAlt style={{ color: 'var(--accent-gold)', fontSize: '0.8rem' }} />
                    <span>ID // KMS-IND-01</span>
                  </div>
                  <div className="id-card-status">
                    <span className="id-status-pulse" />
                    <span>VERIFIED</span>
                  </div>
                </div>

                {/* Portrait Frame */}
                <div className="id-portrait-frame">
                  <img
                    ref={portraitRef}
                    src="/Portfolio_Img.png"
                    alt={personalInfo.name}
                    loading="lazy"
                    decoding="async"
                    className="id-portrait-img"
                  />
                  <div className="id-portrait-overlay" />
                  <div className="id-portrait-tag">
                    <span>FULL STACK</span>
                    <span>MERN // INDIA</span>
                  </div>
                </div>

                {/* Identity Core Metadata */}
                <div className="id-identity-block">
                  <h3 className="id-person-name">{personalInfo.name}</h3>
                  <p className="id-person-role">{personalInfo.role}</p>
                </div>

                {/* Contact & Location Rows */}
                <div className="id-meta-list">
                  <a
                    href="https://www.google.com/maps/place/Indore,+Madhya+Pradesh"
                    target="_blank"
                    rel="noreferrer"
                    className="id-meta-row"
                  >
                    <span className="id-meta-icon"><FaMapMarkerAlt /></span>
                    <div className="id-meta-text">
                      <span className="id-meta-label">LOCATION</span>
                      <span className="id-meta-val">{personalInfo.location}</span>
                    </div>
                    <FaGlobe className="id-meta-trailing" />
                  </a>

                  <div className="id-meta-row">
                    <span className="id-meta-icon"><FaEnvelope /></span>
                    <div className="id-meta-text" style={{ minWidth: 0 }}>
                      <span className="id-meta-label">EMAIL</span>
                      <a href={`mailto:${personalInfo.email}`} className="id-meta-val id-email-text">
                        {personalInfo.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="id-copy-btn"
                      title="Copy Email"
                      aria-label="Copy email address"
                    >
                      {copied ? <FaCheck style={{ color: '#34D399' }} /> : <FaCopy />}
                    </button>
                  </div>
                </div>

                {/* Card Bottom Footer */}
                <div className="id-card-footer">
                  <span>MERN STACK</span>
                  <span>FULL-STACK</span>
                  <span>PORTFOLIO</span>
                </div>
              </motion.div>
            </motion.div>

            {/* ═══════════════════════════════════════════════════════════
                RIGHT PANEL: PROFESSIONAL DATA & ANALYTICS DASHBOARD
               ═══════════════════════════════════════════════════════════ */}
            <div className="id-right-panel">
              {/* Top Metric Cards */}
              <motion.div variants={itemVariants} className="id-metrics-grid">
                {metricCards.map((m) => (
                  <div key={m.label} className="id-metric-card">
                    <div className="id-metric-label">{m.label}</div>
                    <div className="id-metric-value">
                      <AnimatedCounter
                        end={m.value}
                        suffix={m.suffix}
                        reducedMotion={prefersReducedMotion}
                      />
                    </div>
                    <div className="id-metric-sub">{m.sub}</div>
                  </div>
                ))}
              </motion.div>

              {/* Editorial Introduction: Beyond The Code */}
              <motion.div variants={itemVariants} className="id-panel-card id-intro-card">
                <div className="id-panel-header">
                  <span className="id-panel-kicker">
                    <FaLayerGroup style={{ color: 'var(--accent-gold)' }} />
                    About Me
                  </span>
                  <span className="id-panel-tag">VERIFIED BIO</span>
                </div>
                <h3 className="id-intro-heading">Beyond The Code</h3>
                <p className="id-intro-lead">
                  I&apos;m a Full Stack Software Engineer who loves turning ideas into real-world digital products — solving complex engineering problems and crafting practical, seamless user experiences.
                </p>
                <p className="id-intro-body">
                  {personalInfo.bio[0]}
                </p>
              </motion.div>

              {/* Unique Feature: DEVELOPER SIGNAL Console */}
              <motion.div variants={itemVariants} className="id-panel-card id-signal-console">
                <div className="id-panel-header">
                  <span className="id-panel-kicker">
                    <FaTerminal style={{ color: 'var(--accent-gold)' }} />
                    DEVELOPER SIGNAL
                  </span>
                  <span className="id-signal-badge">
                    <span className="id-signal-dot" />
                    ACTIVE PROFILE
                  </span>
                </div>

                <div className="id-signal-grid">
                  {signalRows.map((row) => (
                    <div key={row.key} className="id-signal-cell">
                      <span className="id-signal-key">{row.key}</span>
                      <span className="id-signal-val" style={{ color: row.accent }}>
                        {row.live && <span className="id-live-indicator" />}
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .id-section-header {
          text-align: center;
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .id-eyebrow {
          font-family: var(--font-display);
          font-size: var(--text-label);
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }

        .id-section-title {
          font-family: var(--font-display);
          font-size: var(--text-section);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: #FFFFFF;
          margin: 0;
          background: none;
          -webkit-text-fill-color: initial;
        }

        .id-title-accent {
          background: linear-gradient(135deg, #F5A623 0%, #C084FC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .id-dashboard-grid {
          display: grid;
          grid-template-columns: 335px minmax(0, 1fr);
          gap: 1.5rem;
          align-items: stretch;
        }

        .id-left-col {
          width: 100%;
          min-width: 0;
          display: flex;
        }

        /* ── BLACK & GOLD DIGITAL ID CARD ── */
        .id-card-shell {
          position: relative;
          width: 100%;
          border-radius: 18px;
          padding: 1rem 1.15rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: linear-gradient(155deg, rgba(16, 19, 32, 0.9) 0%, rgba(7, 9, 16, 0.96) 100%);
          border: 1px solid rgba(245, 166, 35, 0.22);
          box-shadow:
            0 24px 55px rgba(0, 0, 0, 0.75),
            0 0 28px rgba(245, 166, 35, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.07);
          overflow: hidden;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .id-card-top-accent {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2.5px;
          background: linear-gradient(90deg, transparent, #F5A623, #C084FC, transparent);
          z-index: 4;
          pointer-events: none;
        }

        .id-card-sheen {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle 280px at var(--id-glow-x, -200px) var(--id-glow-y, -200px), rgba(245, 166, 35, 0.09), rgba(192, 132, 252, 0.04) 50%, transparent 75%);
          pointer-events: none;
          z-index: 2;
        }

        .id-scan-line {
          position: absolute;
          left: 0;
          right: 0;
          height: 1.5px;
          background: linear-gradient(90deg, transparent 0%, rgba(245, 166, 35, 0.6) 50%, transparent 100%);
          box-shadow: 0 0 12px rgba(245, 166, 35, 0.4);
          opacity: 0.35;
          pointer-events: none;
          z-index: 4;
          animation: id-scan-sweep 6s infinite ease-in-out;
        }

        @keyframes id-scan-sweep {
          0% { top: 4%; opacity: 0; }
          15% { opacity: 0.45; }
          85% { opacity: 0.45; }
          100% { top: 96%; opacity: 0; }
        }

        .id-card-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 0.55rem;
          margin-bottom: 0.7rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.68rem;
          position: relative;
          z-index: 3;
        }

        .id-card-code {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: rgba(255, 255, 255, 0.78);
          font-weight: 700;
          letter-spacing: 0.08em;
        }

        .id-card-status {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: var(--accent-gold);
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
          background: rgba(245, 166, 35, 0.1);
          border: 1px solid rgba(245, 166, 35, 0.28);
        }

        .id-status-pulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #34D399;
          box-shadow: 0 0 8px #34D399;
        }

        .id-portrait-frame {
          position: relative;
          width: 100%;
          height: 195px;
          border-radius: 14px;
          overflow: hidden;
          background: #05070e;
          border: 1px solid rgba(245, 166, 35, 0.22);
          margin-bottom: 0.75rem;
          z-index: 3;
        }

        .id-portrait-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
        }

        .id-portrait-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(7, 9, 16, 0.88) 0%, rgba(7, 9, 16, 0.18) 38%, transparent 65%);
          pointer-events: none;
        }

        .id-portrait-tag {
          position: absolute;
          bottom: 0.65rem;
          left: 0.8rem;
          right: 0.8rem;
          display: flex;
          justify-content: space-between;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.64rem;
          color: rgba(255, 255, 255, 0.65);
          letter-spacing: 0.08em;
          z-index: 4;
        }

        .id-identity-block {
          margin-bottom: 0.65rem;
          position: relative;
          z-index: 3;
        }

        .id-person-name {
          font-family: var(--font-display);
          font-size: 1.28rem;
          font-weight: 800;
          color: #FFFFFF;
          margin: 0 0 0.15rem 0;
          letter-spacing: -0.02em;
        }

        .id-person-role {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--accent-gold);
          margin: 0;
          line-height: 1.35;
        }

        .id-meta-list {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          margin-bottom: 0.75rem;
          position: relative;
          z-index: 3;
        }

        .id-meta-row {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.48rem 0.75rem;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.06);
          transition: border-color 0.25s ease, background-color 0.25s ease;
        }

        .id-meta-row:hover {
          border-color: rgba(245, 166, 35, 0.28);
          background: rgba(255, 255, 255, 0.045);
        }

        .id-meta-icon {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: rgba(245, 166, 35, 0.08);
          border: 1px solid rgba(245, 166, 35, 0.2);
          color: var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .id-meta-text {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .id-meta-label {
          font-size: 0.64rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.42);
          letter-spacing: 0.07em;
        }

        .id-meta-val {
          font-size: 0.85rem;
          font-weight: 600;
          color: #FFFFFF;
        }

        .id-email-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
          transition: color 0.2s ease;
        }

        .id-email-text:hover {
          color: var(--accent-gold);
        }

        .id-meta-trailing {
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.85rem;
          flex-shrink: 0;
        }

        .id-copy-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .id-copy-btn:hover {
          color: var(--accent-gold);
          border-color: rgba(245, 166, 35, 0.35);
        }

        .id-card-footer {
          display: flex;
          justify-content: space-between;
          padding-top: 0.6rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.64rem;
          color: rgba(255, 255, 255, 0.42);
          letter-spacing: 0.07em;
          position: relative;
          z-index: 3;
        }

        /* ── RIGHT PANEL: DATA DASHBOARD ── */
        .id-right-panel {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.85rem;
          min-width: 0;
          width: 100%;
        }

        .id-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.75rem;
        }

        .id-metric-card {
          padding: 0.72rem 0.9rem;
          border-radius: 14px;
          background: var(--glass-bg-card);
          border: var(--glass-border);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .id-metric-card:hover {
          transform: translateY(-3px);
          border-color: rgba(245, 166, 35, 0.35);
        }

        .id-metric-label {
          font-size: 0.64rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.07em;
          color: rgba(255, 255, 255, 0.48);
          margin-bottom: 0.2rem;
        }

        .id-metric-value {
          font-family: var(--font-display);
          font-size: 1.45rem;
          font-weight: 900;
          color: #FFFFFF;
          line-height: 1.1;
          margin-bottom: 0.15rem;
        }

        .id-metric-sub {
          font-size: 0.7rem;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .id-panel-card {
          padding: 0.95rem 1.2rem;
          border-radius: 16px;
          background: var(--glass-bg-card);
          border: var(--glass-border);
          box-shadow: var(--glass-shadow);
          backdrop-filter: var(--glass-blur);
          -webkit-backdrop-filter: var(--glass-blur);
        }

        .id-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 0.55rem;
          padding-bottom: 0.45rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          flex-wrap: wrap;
        }

        .id-panel-kicker {
          font-family: var(--font-display);
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .id-panel-tag {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.62rem;
          font-weight: 700;
          color: var(--accent-gold);
          padding: 0.18rem 0.5rem;
          border-radius: 999px;
          background: rgba(245, 166, 35, 0.09);
          border: 1px solid rgba(245, 166, 35, 0.24);
        }

        .id-intro-heading {
          font-family: var(--font-display);
          font-size: clamp(1.15rem, 1.6vw, 1.4rem);
          font-weight: 800;
          color: #FFFFFF;
          margin: 0 0 0.35rem 0;
          letter-spacing: -0.02em;
        }

        .id-intro-lead {
          font-size: 0.9rem;
          line-height: 1.52;
          color: rgba(255, 255, 255, 0.88);
          margin: 0 0 0.45rem 0;
          padding-left: 0.8rem;
          border-left: 2.5px solid var(--accent-gold);
          max-width: 68ch;
        }

        .id-intro-body {
          font-size: 0.84rem;
          line-height: 1.52;
          color: var(--text-secondary);
          margin: 0;
          max-width: 68ch;
        }

        /* ── DEVELOPER SIGNAL CONSOLE ── */
        .id-signal-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 0.65rem;
          font-weight: 700;
          color: #34D399;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(52, 211, 153, 0.3);
        }

        .id-signal-dot,
        .id-live-indicator {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #34D399;
          box-shadow: 0 0 8px #34D399;
          display: inline-block;
          animation: id-signal-blink 2s infinite ease-in-out;
        }

        @keyframes id-signal-blink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.25); }
        }

        .id-signal-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.55rem;
        }

        .id-signal-cell {
          padding: 0.5rem 0.75rem;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .id-signal-key {
          font-size: 0.62rem;
          font-weight: 700;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
          letter-spacing: 0.08em;
        }

        .id-signal-val {
          font-size: 0.82rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          line-height: 1.3;
        }

        @media (min-width: 1600px) {
          .id-about-section {
            padding: 28px 0 36px 0 !important;
          }
          .id-section-header {
            margin-bottom: 1.65rem;
          }
          .id-portrait-frame {
            height: 225px;
          }
          .id-right-panel {
            gap: 1rem;
          }
        }

        /* ── TABLET (<= 1024px) ── */
        @media (max-width: 1024px) {
          .id-dashboard-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
          }
          .id-card-shell {
            max-width: 440px;
            margin: 0 auto;
          }
          .id-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* ── MOBILE (<= 768px) ── */
        @media (max-width: 768px) {
          .id-about-section {
            padding: 32px 0 44px 0 !important;
          }
          .id-section-header {
            margin-bottom: 1.5rem;
          }
          .id-card-shell {
            max-width: 100%;
            padding: 1.1rem;
            border-radius: 18px;
          }
          .id-portrait-frame {
            height: 250px;
          }
          .id-metrics-grid {
            gap: 0.7rem;
          }
          .id-metric-card {
            padding: 0.85rem 0.9rem;
          }
          .id-metric-value {
            font-size: 1.45rem;
          }
          .id-panel-card {
            padding: 1.15rem 1.05rem;
            border-radius: 16px;
          }
          .id-signal-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .id-scan-line {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
