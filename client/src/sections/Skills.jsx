import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaServer, FaDatabase, FaTools,
  FaReact, FaHtml5, FaNodeJs, FaCloud, FaGitAlt,
  FaLanguage, FaGithub, FaExchangeAlt
} from 'react-icons/fa';
import { SiC, SiCplusplus, SiTailwindcss, SiCss, SiExpress, SiMongodb, SiMysql, SiJavascript, SiSqlite } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { skills } from '../data/data';
import GlassCard from '../components/ui/GlassCard';
import useReducedMotionSafe from '../hooks/useReducedMotionSafe';

const getCategoryIcon = (key) => {
  switch (key.toLowerCase()) {
    case 'language':
      return <FaLanguage />;
    case 'frontend':
      return <FaCode />;
    case 'backend':
      return <FaServer />;
    case 'database':
      return <FaDatabase />;
    case 'tools':
      return <FaTools />;
    default:
      return <FaCode />;
  }
};

const getSkillIcon = (name) => {
  const n = name.toLowerCase();

  // Programming Languages
  if (n === "c") return <SiC style={{ color: "#A8B9CC" }} />;
  if (n.includes("c++")) return <SiCplusplus style={{ color: "#00599C" }} />;
  if (n.includes("javascript")) return <SiJavascript style={{ color: "#F7DF1E" }} />;

  // Frontend
  if (n.includes("tailwind")) return <SiTailwindcss style={{ color: "#06B6D4" }} />;
  if (n.includes("react")) return <FaReact style={{ color: "#61DAFB" }} />;
  if (n.includes("html")) return <FaHtml5 style={{ color: "#E34F26" }} />;
  if (n.includes("css")) return <SiCss style={{ color: "#1572B6" }} />;

  // Backend
  if (n.includes("node")) return <FaNodeJs style={{ color: "#339933" }} />;
  if (n.includes("express")) return <SiExpress style={{ color: "#ffffff" }} />;
  if (n.includes("rest")) return <FaCloud style={{ color: "#3B82F6" }} />;
  if (n.includes("crud")) return <FaExchangeAlt style={{ color: "#22C55E" }} />;

  // Database
  if (n.includes("mongodb")) return <SiMongodb style={{ color: "#47A248" }} />;
  if (n.includes("mysql")) return <SiMysql style={{ color: "#4479A1" }} />;
  if (n.includes("sql")) return <SiSqlite style={{ color: "#003B57" }} />;

  // Tools
  if (n.includes("github")) return <FaGithub style={{ color: "#ffffff" }} />;
  if (n.includes("git")) return <FaGitAlt style={{ color: "#F05032" }} />;
  if (n.includes("vs code") || n.includes("vscode"))
    return <VscVscode style={{ color: "#007ACC" }} />;
  if (n.includes("canva")) {
    return (
      <svg
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="11" fill="#00C4CC" />
        <path
          d="M15.48 14.37c-.27 0-.52.18-.65.43-.55 1.07-1.58 1.98-2.94 1.98-1.57 0-2.58-1.36-2.58-3.36 0-2.66 1.54-4.73 3.41-4.73.84 0 1.38.45 1.38 1.15 0 .64-.41 1.04-.41 1.49 0 .31.24.53.59.53.72 0 1.48-.76 1.48-1.91 0-1.45-1.24-2.55-3.13-2.55-3.09 0-5.44 2.75-5.44 6.13 0 2.9 1.72 4.65 4.18 4.65 2.09 0 3.74-1.37 4.41-2.85.15-.33.17-.96-.3-.96z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return <FaCode />;
};

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const barVariants = useReducedMotionSafe({
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }
    })
  });

  const categories = [
    { title: 'Programming Languages', key: 'Language' },
    { title: 'Frontend Engineering', key: 'frontend' },
    { title: 'Backend Systems', key: 'backend' },
    { title: 'Databases', key: 'database' },
    { title: 'Tools & Workflow', key: 'tools' }
  ];

  return (
    <section
      id="skills"
      style={{
        padding: '15px 0 50px 0',
        backgroundColor: '#020205',
        position: 'relative',
        zIndex: 5
      }}
    >
      {/* Decorative Blob */}
      <div
        className="glow-blob blob-navy float-1"
        style={{ top: '30%', left: '-10%', opacity: 0.3, width: '400px', height: '400px' }}
      />

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="skills-header"
            style={{
              textAlign: 'center',
              marginBottom: '2rem',
              paddingTop: '0'
            }}
          >
            <span
              style={{
                fontSize: 'var(--text-label)',
                color: 'var(--accent-gold)',
                fontWeight: '700',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-display)'
              }}
            >
              <span style={{ color: '#C084FC' }}>✦</span> EXPERTISE <span style={{ color: '#C084FC' }}>✦</span>
            </span>

            <h2 style={{
              marginTop: '0.25rem',
              marginBottom: '0',
              fontSize: 'var(--text-section)',
              lineHeight: '1.1',
              fontFamily: 'var(--font-display)',
              fontWeight: '900',
              letterSpacing: '-0.03em',
              background: 'none',
              WebkitTextFillColor: 'initial'
            }}>
              <span style={{ color: '#FFFFFF' }}>Technical </span>
              <span style={{
                background: 'linear-gradient(135deg, #F5A623 30%, #C084FC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>Skills</span>
            </h2>
          </motion.div>

          {/* Skills Grid */}
          <div className="skills-grid">
            {categories.map((cat, index) => (
              <motion.div key={index} variants={itemVariants}>
                <GlassCard hoverEffect={true} className="skill-card" style={{ height: '100%' }}>
                  <h3
                    className="skill-cat-title"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-card-title)',
                      color: '#FFFFFF',
                      marginBottom: '1.25rem',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                      paddingBottom: '0.65rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}
                  >
                    <span style={{ color: 'var(--accent-gold)', display: 'flex' }}>
                      {getCategoryIcon(cat.key)}
                    </span>
                    {cat.title}
                  </h3>
                  <div className="skill-items-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
                    {skills[cat.key].map((skill, sIndex) => (
                      <div key={sIndex} style={{ width: '100%' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: '600', fontSize: '0.95rem', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ display: 'flex', fontSize: '1.1rem' }}>{getSkillIcon(skill.name)}</span>
                            {skill.name}
                          </span>
                          <span style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', fontWeight: '700' }}>{skill.level}%</span>
                        </div>
                        {/* Progress Bar Track */}
                        <div className="progress-glow-wrap">
                          {/* Animated Fill */}
                          <motion.div
                            variants={barVariants}
                            custom={skill.level}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="progress-glow-bar"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Currently Learning Section */}
        </motion.div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
        }
        @media (max-width: 768px) {
          #skills {
            padding: 20px 0 36px 0 !important;
          }
          .skills-header {
            padding-top: 0 !important;
            margin-bottom: 1.25rem !important;
          }
          .skills-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .skill-card {
            padding: 1.25rem !important;
          }
          .skill-cat-title {
            font-size: 1.08rem !important;
            margin-bottom: 1.15rem !important;
            padding-bottom: 0.6rem !important;
          }
          .skill-items-list {
            gap: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
