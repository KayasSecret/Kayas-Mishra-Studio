import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGithub, FaExternalLinkAlt, FaTimes, FaReact, FaNodeJs,
  FaPython, FaHtml5, FaCode, FaCloud, FaLock
} from 'react-icons/fa';
import {
  SiTypescript, SiJavascript, SiTailwindcss, SiExpress,
  SiMongodb, SiRedux, SiFastapi, SiCss
} from 'react-icons/si';
import { projects } from '../data/data';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import useReducedMotionSafe from '../hooks/useReducedMotionSafe';

const getTechBadgeMeta = (tech) => {
  const t = tech.toLowerCase();
  if (t.includes('react')) return { icon: <FaReact />, color: '#61DAFB' };
  if (t.includes('typescript')) return { icon: <SiTypescript />, color: '#3178C6' };
  if (t.includes('javascript')) return { icon: <SiJavascript />, color: '#F7DF1E' };
  if (t.includes('tailwind')) return { icon: <SiTailwindcss />, color: '#06B6D4' };
  if (t.includes('node')) return { icon: <FaNodeJs />, color: '#339933' };
  if (t.includes('express')) return { icon: <SiExpress />, color: '#E5E7EB' };
  if (t.includes('mongodb')) return { icon: <SiMongodb />, color: '#47A248' };
  if (t.includes('redux')) return { icon: <SiRedux />, color: '#9F7AEA' };
  if (t.includes('fastapi')) return { icon: <SiFastapi />, color: '#009688' };
  if (t.includes('python')) return { icon: <FaPython />, color: '#3776AB' };
  if (t.includes('html')) return { icon: <FaHtml5 />, color: '#E34F26' };
  if (t.includes('css')) return { icon: <SiCss />, color: '#1572B6' };
  if (t.includes('jwt') || t.includes('auth')) return { icon: <FaLock />, color: '#F5A623' };
  if (t.includes('rest') || t.includes('api') || t.includes('cloud')) return { icon: <FaCloud />, color: '#3B82F6' };
  return { icon: <FaCode />, color: '#C084FC' };
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    setShowAll(false);
  }, [filter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    };
  }, [selectedProject]);

  const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'Tools'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const displayedProjects = isMobile && !showAll 
    ? filteredProjects.slice(0, 2) 
    : filteredProjects;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = useReducedMotionSafe({
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  });

  const modalContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.08
      }
    }
  };

  const modalSectionVariants = useReducedMotionSafe({
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
    }
  });

  const modalImageVariants = useReducedMotionSafe({
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  });

  return (
    <section 
      id="projects" 
      style={{
        padding: '14px 0 24px 0',
        backgroundColor: '#020205',
        position: 'relative',
        zIndex: selectedProject ? 1100 : 5
      }}
    >
      {/* Decorative Blob */}
      <div 
        className="glow-blob blob-navy float-2" 
        style={{ bottom: '10%', right: '-10%', opacity: 0.3, width: '400px', height: '400px' }} 
      />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
          <span className="projects-eyebrow" style={{ 
            fontSize: 'var(--text-label)', 
            color: 'var(--accent-gold)', 
            fontWeight: '700', 
            letterSpacing: '0.18em', 
            textTransform: 'uppercase',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: 'var(--font-display)',
            paddingTop: '0'
          }}>
            ✦ MY WORKS ✦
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
            <span style={{ color: '#FFFFFF' }}>Featured </span>
            <span style={{ 
              background: 'linear-gradient(135deg, #F5A623 30%, #C084FC 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block'
            }}>Projects</span>
          </h2>
        </div>

        {/* Filter Navigation */}
        <div 
          className="projects-filter-bar"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.6rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem'
          }}
        >
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '0.42rem 1.15rem',
                  borderRadius: '99px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  fontFamily: 'var(--font-display)',
                  backgroundColor: isActive ? 'rgba(245, 166, 35, 0.08)' : 'rgba(11, 15, 25, 0.4)',
                  color: isActive ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.65)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.06)',
                  boxShadow: isActive ? '0 0 15px rgba(245, 166, 35, 0.15)' : 'none',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                }}
                className="filter-btn"
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="projects-grid"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => {
              const glowColors = [
                'rgba(245, 166, 35, 0.35)', // Gold
                'rgba(139, 92, 246, 0.35)', // Purple
                'rgba(251, 146, 60, 0.35)'  // Warm Orange
              ];
              const glowColor = glowColors[index % glowColors.length];

              return (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  style={{ height: '100%' }}
                >
                  <GlassCard 
                    hoverEffect={true} 
                    onClick={() => setSelectedProject(project)}
                    style={{ 
                      cursor: 'pointer',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '0',
                      borderColor: glowColor,
                      boxShadow: `0 10px 30px rgba(0, 0, 0, 0.6), 0 0 15px ${glowColor.replace('0.35', '0.05')}`,
                    }}
                    className="project-glow-card"
                  >
                    {/* Top Gradient Accent Bar */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '2.5px',
                        background: 'linear-gradient(90deg, transparent, #F5A623, #C084FC, transparent)',
                        zIndex: 12,
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Project Image */}
                    <div className="project-image-wrap" style={{ position: 'relative', width: '100%', height: '180px', overflow: 'hidden' }}>
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        initial={{ opacity: 0, scale: 1.05 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'top center',
                          transition: 'transform 0.5s ease',
                        }}
                        className="project-card-image"
                      />

                      {/* Subtle Bottom Gradient Overlay */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to top, rgba(11, 15, 25, 0.72) 0%, transparent 50%)',
                          pointerEvents: 'none',
                        }}
                      />
                      
                      {/* Category Tag */}
                      <div 
                        style={{
                          position: 'absolute',
                          top: '0.9rem',
                          left: '0.9rem',
                          padding: '0.28rem 0.7rem',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(11, 15, 25, 0.85)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(245, 166, 35, 0.35)',
                          fontSize: '0.68rem',
                          fontWeight: '700',
                          color: 'var(--accent-gold)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em'
                        }}
                      >
                        {project.category}
                      </div>

                      {/* Diagonal Arrow Icon */}
                      <div className="diagonal-arrow-wrap">
                        <span>↗</span>
                      </div>
                    </div>

                    {/* Project Content (Compact Card View + Tech Badges) */}
                    <div className="project-card-body" style={{ padding: '0.9rem 1.1rem 1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      {/* Year & Subtle Category Meta Row */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.3rem' }}>
                        <span style={{ fontSize: '0.74rem', color: 'var(--accent-gold)', fontWeight: '700', letterSpacing: '0.06em' }}>
                          {project.year}
                        </span>
                        <span style={{ fontSize: '0.7rem', color: 'rgba(192, 132, 252, 0.85)', fontWeight: '600', letterSpacing: '0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {project.category}
                        </span>
                      </div>

                      {/* Project Title */}
                      <h3 style={{ fontFamily: 'var(--font-display)', color: '#FFFFFF', fontSize: '1.08rem', fontWeight: '800', lineHeight: '1.25', marginBottom: '0.6rem' }}>
                        {project.title}
                      </h3>

                      {/* Compact Technology Badges (max 4 + overflow indicator) */}
                      {project.techStack?.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.8rem' }}>
                          {project.techStack.slice(0, 4).map((tech, tIdx) => {
                            const meta = getTechBadgeMeta(tech);
                            return (
                              <motion.span
                                key={tech}
                                initial={{ opacity: 0, y: 6 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: tIdx * 0.05 }}
                                className="project-card-tech-badge"
                              >
                                <span style={{ color: meta.color, display: 'inline-flex', fontSize: '0.82rem' }}>
                                  {meta.icon}
                                </span>
                                <span>{tech}</span>
                              </motion.span>
                            );
                          })}
                          {project.techStack.length > 4 && (
                            <span className="project-card-tech-badge project-card-tech-more">
                              +{project.techStack.length - 4}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Card Action Buttons (GitHub Code & Live Demo) */}
                      <div 
                        style={{ 
                          display: 'grid', 
                          gridTemplateColumns: '1fr 1fr', 
                          gap: '0.55rem', 
                          marginTop: 'auto',
                          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                          paddingTop: '0.75rem'
                        }}
                      >
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ width: '100%' }}
                        >
                          <Button 
                            variant="secondary" 
                            style={{ 
                              width: '100%', 
                              padding: '0.44rem 0.7rem', 
                              fontSize: '0.78rem',
                              borderRadius: '8px',
                              gap: '0.4rem',
                              backgroundColor: 'rgba(11, 15, 25, 0.65)',
                              border: '1px solid rgba(255, 255, 255, 0.06)'
                            }}
                          >
                            <FaGithub style={{ fontSize: '0.88rem' }} /> Code
                          </Button>
                        </a>
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ width: '100%' }}
                        >
                          <Button 
                            variant="primary" 
                            style={{ 
                              width: '100%', 
                              padding: '0.44rem 0.7rem', 
                              fontSize: '0.78rem',
                              borderRadius: '8px',
                              gap: '0.4rem'
                            }}
                          >
                            <FaExternalLinkAlt style={{ fontSize: '0.72rem' }} /> Live Demo
                          </Button>
                        </a>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {isMobile && filteredProjects.length > 2 && (
          <div className="projects-more-wrap" style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem', marginBottom: '3.5rem', position: 'relative', zIndex: 10 }}>
            <Button
              variant="secondary"
              onClick={() => setShowAll(!showAll)}
              style={{
                borderRadius: '99px',
                padding: '0.65rem 1.85rem',
                fontSize: '0.85rem',
                fontWeight: '700',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backgroundColor: 'rgba(11, 15, 25, 0.65)',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
                color: '#FFFFFF'
              }}
            >
              {showAll ? 'Show Less ▴' : 'View More Projects ▾'}
            </Button>
          </div>
        )}

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div 
              className="project-modal-overlay"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem'
              }}
            >
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgba(2, 2, 5, 0.86)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              />

              {/* Modal Card */}
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '880px',
                  maxHeight: '90vh',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(180deg, #0d1220 0%, #070a14 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '22px',
                  boxShadow: '0 32px 80px rgba(0, 0, 0, 0.9), 0 0 40px rgba(192, 132, 252, 0.08)',
                  zIndex: 1001,
                }}
                className="modal-shell"
              >
                {/* Top Accent Gradient Bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, transparent, #F5A623, #C084FC, transparent)',
                    zIndex: 1003,
                    pointerEvents: 'none',
                  }}
                />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(11, 15, 25, 0.85)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 1004,
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.5)',
                    transition: 'var(--transition-fast)',
                  }}
                  className="close-modal-btn"
                >
                  <FaTimes />
                </button>

                {/* Inner Scroll Container */}
                <div
                  data-lenis-prevent
                  className="modal-content"
                  style={{
                    width: '100%',
                    flex: 1,
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    scrollBehavior: 'smooth',
                  }}
                >
                {/* Hero Image with Smooth Reveal */}
                <motion.div
                  variants={modalImageVariants}
                  initial="hidden"
                  animate="visible"
                  className="project-modal-hero"
                  style={{ width: '100%', height: '340px', position: 'relative', overflow: 'hidden' }}
                >
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, #0d1220 4%, rgba(13, 18, 32, 0.45) 45%, rgba(2, 2, 5, 0.2) 100%)',
                      pointerEvents: 'none',
                    }}
                  />
                  {/* Floating Category + Year over Hero Bottom */}
                  <div
                    className="project-modal-hero-badges"
                    style={{
                      position: 'absolute',
                      bottom: '1rem',
                      left: '2rem',
                      right: '2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      flexWrap: 'wrap',
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: '#000000',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        padding: '0.3rem 0.85rem',
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #F5A623 0%, #fbbf24 100%)',
                        boxShadow: '0 4px 14px rgba(245, 166, 35, 0.35)',
                      }}
                    >
                      {selectedProject.category}
                    </span>
                    <span
                      style={{
                        fontSize: '0.74rem',
                        color: '#E5E7EB',
                        fontWeight: '700',
                        padding: '0.28rem 0.8rem',
                        borderRadius: '999px',
                        backgroundColor: 'rgba(11, 15, 25, 0.78)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(192, 132, 252, 0.35)',
                      }}
                    >
                      Completed {selectedProject.year}
                    </span>
                  </div>
                </motion.div>

                {/* Staggered Content */}
                <motion.div
                  variants={modalContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="project-modal-body"
                  style={{ padding: '1.25rem 2rem 2rem' }}
                >
                  {/* Title */}
                  <motion.div variants={modalSectionVariants}>
                    <h2
                      id="project-modal-title"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: '#FFFFFF',
                        fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)',
                        fontWeight: '900',
                        lineHeight: '1.2',
                        letterSpacing: '-0.02em',
                        marginTop: '0.25rem',
                        marginBottom: '1.25rem',
                        background: 'none',
                        WebkitTextFillColor: 'initial',
                      }}
                    >
                      {selectedProject.title}
                    </h2>
                  </motion.div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem', marginBottom: '1.75rem' }}>
                    {/* Overview Card */}
                    <motion.div
                      variants={modalSectionVariants}
                      style={{
                        padding: '1.15rem 1.25rem',
                        borderRadius: '14px',
                        backgroundColor: 'rgba(255, 255, 255, 0.025)',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        borderLeft: '3px solid var(--accent-gold)',
                      }}
                    >
                      <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.45rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Overview
                      </h4>
                      <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'rgba(255,255,255,0.84)', margin: 0 }}>
                        {selectedProject.longDescription || selectedProject.shortDescription}
                      </p>
                    </motion.div>

                    {/* Technology Stack */}
                    {selectedProject.techStack?.length > 0 && (
                      <motion.div variants={modalSectionVariants}>
                        <h4 style={{ color: '#C084FC', marginBottom: '0.65rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Technology Stack
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                          {selectedProject.techStack.map((tech, idx) => (
                            <span key={idx} className="modal-tech-badge">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Key Features & Functionalities */}
                    {selectedProject.features?.length > 0 && (
                      <motion.div variants={modalSectionVariants}>
                        <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.7rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Key Features &amp; Functionalities
                        </h4>
                        <div className="project-modal-features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                          {selectedProject.features.map((feat, idx) => (
                            <div key={idx} className="modal-feature-card">
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.4rem' }}>
                                <span
                                  style={{
                                    width: '30px',
                                    height: '30px',
                                    borderRadius: '8px',
                                    backgroundColor: 'rgba(192, 132, 252, 0.12)',
                                    border: '1px solid rgba(192, 132, 252, 0.25)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.95rem',
                                    flexShrink: 0,
                                  }}
                                >
                                  {feat.icon}
                                </span>
                                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#FFFFFF', fontFamily: 'var(--font-display)' }}>
                                  {feat.title}
                                </span>
                              </div>
                              <p style={{ fontSize: '0.82rem', lineHeight: '1.55', color: 'rgba(255,255,255,0.68)', margin: 0 }}>
                                {feat.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Problem & Solution */}
                    {(selectedProject.problem || selectedProject.solution) && (
                      <motion.div
                        variants={modalSectionVariants}
                        className="project-modal-two-col"
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.9rem' }}
                      >
                        {selectedProject.problem && (
                          <div style={{ padding: '1rem 1.1rem', borderRadius: '14px', backgroundColor: 'rgba(192, 132, 252, 0.04)', border: '1px solid rgba(192, 132, 252, 0.18)' }}>
                            <h4 style={{ color: '#C084FC', marginBottom: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                              The Problem
                            </h4>
                            <p style={{ fontSize: '0.86rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.78)', margin: 0 }}>
                              {selectedProject.problem}
                            </p>
                          </div>
                        )}
                        {selectedProject.solution && (
                          <div style={{ padding: '1rem 1.1rem', borderRadius: '14px', backgroundColor: 'rgba(245, 166, 35, 0.04)', border: '1px solid rgba(245, 166, 35, 0.18)' }}>
                            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                              The Solution
                            </h4>
                            <p style={{ fontSize: '0.86rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.78)', margin: 0 }}>
                              {selectedProject.solution}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* Challenges / Highlights */}
                    {selectedProject.challenges && (
                      <motion.div
                        variants={modalSectionVariants}
                        style={{
                          padding: '1rem 1.15rem',
                          borderRadius: '14px',
                          backgroundColor: 'rgba(255, 255, 255, 0.025)',
                          border: '1px solid rgba(255, 255, 255, 0.07)',
                        }}
                      >
                        <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '0.82rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                          Challenges &amp; Highlights
                        </h4>
                        <p style={{ fontSize: '0.88rem', lineHeight: '1.65', color: 'rgba(255,255,255,0.78)', margin: 0 }}>
                          {selectedProject.challenges}
                        </p>
                      </motion.div>
                    )}

                    {/* My Role & Key Learnings */}
                    <motion.div
                      variants={modalSectionVariants}
                      className="project-modal-two-col"
                      style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.9rem' }}
                    >
                      <div style={{ padding: '1rem 1.1rem', borderRadius: '14px', backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)' }}>
                        <h4 style={{ color: '#FFFFFF', marginBottom: '0.35rem', fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          My Role
                        </h4>
                        <p style={{ fontSize: '0.9rem', color: 'var(--accent-gold)', fontWeight: '600', margin: 0 }}>
                          {selectedProject.myRole}
                        </p>
                      </div>
                      <div style={{ padding: '1rem 1.1rem', borderRadius: '14px', backgroundColor: 'rgba(255, 255, 255, 0.025)', border: '1px solid rgba(255, 255, 255, 0.07)' }}>
                        <h4 style={{ color: '#FFFFFF', marginBottom: '0.35rem', fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          Key Learnings
                        </h4>
                        <p style={{ fontSize: '0.86rem', lineHeight: '1.6', color: 'rgba(255,255,255,0.78)', margin: 0 }}>
                          {selectedProject.learnings}
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Actions */}
                  <motion.div
                    variants={modalSectionVariants}
                    className="project-modal-actions"
                    style={{
                      display: 'flex',
                      gap: '0.85rem',
                      flexWrap: 'wrap',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      paddingTop: '1.25rem',
                    }}
                  >
                    <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                      <Button variant="secondary" className="gap-2">
                        <FaGithub /> GitHub Repository
                      </Button>
                    </a>
                    <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                      <Button variant="primary" className="gap-2">
                        <FaExternalLinkAlt style={{ fontSize: '0.8rem' }} /> Live Demo
                      </Button>
                    </a>
                  </motion.div>
                </motion.div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.5rem;
        }
        @media (min-width: 1600px) {
          #projects {
            padding: 22px 0 36px 0 !important;
          }
          .projects-filter-bar {
            margin-bottom: 1.85rem !important;
          }
          .project-image-wrap {
            height: 205px !important;
          }
        }
        @media (max-width: 1024px) and (min-width: 769px) {
          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.5rem;
          }
        }
        .filter-btn:hover {
          border-color: var(--accent-gold);
          color: #FFFFFF;
        }
        .glass-panel:hover .project-card-image {
          transform: scale(1.05);
        }
        .close-modal-btn:hover {
          background-color: var(--accent-gold);
          color: #000000;
          transform: rotate(90deg);
        }
        .modal-content::-webkit-scrollbar {
          width: 6px;
        }
        .modal-content::-webkit-scrollbar-track {
          background: transparent;
          margin: 14px 0;
        }
        .modal-content::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(192, 132, 252, 0.55) 0%, rgba(245, 166, 35, 0.55) 100%);
          border-radius: 999px;
          border: 1.5px solid transparent;
          background-clip: padding-box;
        }
        .modal-content::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(192, 132, 252, 0.85) 0%, rgba(245, 166, 35, 0.85) 100%);
          border: 1.5px solid transparent;
          background-clip: padding-box;
        }
        
        /* New Mockup Matching Project Card Styles */
        .project-glow-card {
          transition: border-color 0.4s, box-shadow 0.4s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .project-glow-card:hover {
          transform: translateY(-8px) !important;
          border-color: var(--accent-gold) !important;
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.7), 0 0 25px rgba(245, 166, 35, 0.25) !important;
        }
        .diagonal-arrow-wrap {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background-color: rgba(11, 15, 25, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          z-index: 10;
        }
        .project-glow-card:hover .diagonal-arrow-wrap {
          background-color: var(--accent-gold);
          border-color: var(--accent-gold);
          color: #000000;
          box-shadow: 0 0 12px rgba(245, 166, 35, 0.4);
          transform: rotate(45deg);
        }
        .project-glow-card:hover .project-card-image {
          transform: scale(1.08);
        }
        .project-card-tech-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.2rem 0.52rem;
          border-radius: 999px;
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          color: rgba(255, 255, 255, 0.85);
          transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
        }
        .project-glow-card:hover .project-card-tech-badge {
          border-color: rgba(245, 166, 35, 0.22);
          background-color: rgba(255, 255, 255, 0.065);
        }
        .project-card-tech-more {
          color: var(--accent-gold);
          border-color: rgba(245, 166, 35, 0.25);
          background-color: rgba(245, 166, 35, 0.08);
        }
        .modal-tech-badge {
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.34rem 0.85rem;
          border-radius: 999px;
          background-color: rgba(255, 255, 255, 0.045);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
          transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
        }
        .modal-tech-badge:hover {
          transform: translateY(-2px);
          border-color: rgba(245, 166, 35, 0.55);
          background-color: rgba(245, 166, 35, 0.12);
          box-shadow: 0 4px 14px rgba(245, 166, 35, 0.16);
        }
        .modal-feature-card {
          padding: 0.95rem 1rem;
          border-radius: 14px;
          background-color: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.07);
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease, background-color 0.28s ease;
        }
        .modal-feature-card:hover {
          transform: translateY(-3px);
          border-color: rgba(192, 132, 252, 0.38);
          background-color: rgba(192, 132, 252, 0.05);
        }
        
        @media (max-width: 768px) {
          #projects {
            padding: 20px 0 36px 0 !important;
          }
          .projects-eyebrow {
            padding-top: 0 !important;
          }
          .projects-filter-bar {
            margin-bottom: 1.5rem !important;
            gap: 0.45rem !important;
          }
          .filter-btn {
            padding: 0.42rem 0.9rem !important;
            font-size: 0.78rem !important;
          }
          .projects-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .project-image-wrap {
            height: 185px !important;
          }
          .project-card-body {
            padding: 1.15rem !important;
          }
          .projects-more-wrap {
            margin-top: 1.5rem !important;
            margin-bottom: 0.5rem !important;
          }
          .project-modal-overlay {
            padding: 0.5rem !important;
          }
          .modal-shell {
            max-height: 94dvh !important;
            border-radius: 18px !important;
          }
          .project-modal-hero {
            height: 200px !important;
          }
          .project-modal-hero-badges {
            left: 1.15rem !important;
            right: 1.15rem !important;
            bottom: 0.85rem !important;
          }
          .project-modal-body {
            padding: 1rem 1.15rem 1.35rem !important;
          }
          .project-modal-two-col {
            grid-template-columns: 1fr !important;
            gap: 0.85rem !important;
          }
          .project-modal-features-grid {
            grid-template-columns: 1fr !important;
          }
          .project-modal-actions > a,
          .project-modal-actions button {
            width: 100% !important;
            justify-content: center !important;
          }
        }
        @media (max-width: 576px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
