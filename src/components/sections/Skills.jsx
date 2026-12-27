'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import ContentSection from '../common/ContentSection';
import Panel from '../common/Panel';
import { skillCategories, skillRings, skillsSection } from '../../content/siteContent';
import useSkillsOrrery from '../../hooks/useSkillsOrrery';

const CATEGORY_TO_RING = {
  Languages: 'backend',
  Backend: 'backend',
  Frontend: 'web',
  Databases: 'data',
  'AI Tech Stack': 'ai',
  'Cloud & DevOps': 'devops',
  Tools: 'devops',
};

function Skills() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const badgeRefs = useRef(new Map());

  const [status, setStatus] = useState('loading');
  const [viewMode, setViewMode] = useState('orrery');
  const [activeRingId, setActiveRingId] = useState(null);
  const [paused, setPaused] = useState(false);
  const [hoveredKey, setHoveredKey] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  const [resetSignal, setResetSignal] = useState(0);

  const handleStatus = useCallback((nextStatus) => {
    setStatus(nextStatus);
  }, []);

  useSkillsOrrery({
    stageRef,
    canvasRef,
    badgeRefs,
    rings: skillRings,
    viewMode,
    activeRingId,
    paused,
    hoveredKey,
    selectedKey,
    resetSignal,
    onStatus: handleStatus,
  });

  const flatSkills = useMemo(
    () =>
      skillRings.flatMap((ring) =>
        ring.items.map((item) => ({
          key: `${ring.id}:${item.name}`,
          ring,
          item,
        })),
      ),
    [],
  );

  const inspectedSkill = useMemo(() => {
    const targetKey = hoveredKey || selectedKey;
    if (!targetKey) return null;
    return flatSkills.find((entry) => entry.key === targetKey) || null;
  }, [flatSkills, hoveredKey, selectedKey]);

  const activeRing = useMemo(
    () => skillRings.find((ring) => ring.id === activeRingId) || null,
    [activeRingId],
  );

  const setBadgeRef = useCallback((key) => (node) => {
    if (node) {
      badgeRefs.current.set(key, node);
    } else {
      badgeRefs.current.delete(key);
    }
  }, []);

  const handleCategoryClick = (categoryLabel) => {
    const ringId = CATEGORY_TO_RING[categoryLabel] || null;
    setActiveRingId((prev) => (prev === ringId ? null : ringId));
    setSelectedKey(null);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <ContentSection
      id="skills"
      className="reveal skills-section"
      eyebrow={skillsSection.eyebrow}
      title={skillsSection.title}
      copy={skillsSection.copy}
    >
      <Panel className="skills-panel" innerClassName="skills-inner">
        <div className="skills-toolbar" role="toolbar" aria-label="3D skills orrery controls">
          <div className="skills-filters">
            <div className="skills-mode-switch" role="group" aria-label="3D view mode">
              <button
                type="button"
                className={`skills-mode-btn${viewMode === 'orrery' ? ' is-active' : ''}`}
                onClick={() => setViewMode('orrery')}
              >
                Orrery
              </button>
              <button
                type="button"
                className={`skills-mode-btn${viewMode === 'gallery' ? ' is-active' : ''}`}
                onClick={() => setViewMode('gallery')}
              >
                Gallery
              </button>
            </div>

            <button
              type="button"
              className={`skills-chip${activeRingId === null ? ' is-active' : ''}`}
              onClick={() => setActiveRingId(null)}
            >
              All ({flatSkills.length})
            </button>
            {skillRings.map((ring) => (
              <button
                key={ring.id}
                type="button"
                className={`skills-chip${activeRingId === ring.id ? ' is-active' : ''}`}
                style={{ '--ring-color': ring.color }}
                onClick={() => setActiveRingId((prev) => (prev === ring.id ? null : ring.id))}
              >
                <span className="skills-chip-dot" aria-hidden="true" />
                {ring.label}
              </button>
            ))}
          </div>

          <div className="skills-actions">
            <button
              type="button"
              className="skills-action-btn"
              onClick={() => setPaused((prev) => !prev)}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              className="skills-action-btn"
              onClick={() => {
                setActiveRingId(null);
                setSelectedKey(null);
                setResetSignal((n) => n + 1);
              }}
            >
              Reset view
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`skills-stage${viewMode === 'gallery' ? ' is-gallery' : ''}${status === 'ready' ? ' is-ready' : ''}${status === 'fallback' ? ' is-fallback' : ''}`}
          aria-label="Interactive 3D showcase of sculpted tech stack tools"
        >
          {status !== 'fallback' ? (
            <>
              <canvas ref={canvasRef} id="skills-canvas" aria-hidden="true" />
              <div className="skills-badges-layer">
                {flatSkills.map(({ key, ring, item }) => {
                  const isActive = key === selectedKey || key === hoveredKey;
                  return (
                    <button
                      key={key}
                      ref={setBadgeRef(key)}
                      type="button"
                      className={`skills-node-badge${isActive ? ' is-active' : ''}`}
                      style={{ '--ring-color': ring.color }}
                      aria-label={`${item.name} — ${ring.label}`}
                      onMouseEnter={() => setHoveredKey(key)}
                      onMouseLeave={() => setHoveredKey((prev) => (prev === key ? null : prev))}
                      onFocus={() => setHoveredKey(key)}
                      onBlur={() => setHoveredKey((prev) => (prev === key ? null : prev))}
                      onClick={() => setSelectedKey((prev) => (prev === key ? null : key))}
                    >
                      <span className="skills-node-tag">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <img
              src="/models/skills-orrery-preview.png"
              alt="3D mechanical armillary preview of Sachinn P's skills and tech stack"
              className="skills-fallback-img"
            />
          )}

          <div className="skills-hint" aria-hidden="true">
            {viewMode === 'gallery'
              ? 'Drag to tilt · Click any 3D model'
              : 'Drag to orbit · Switch to Gallery for close-ups'}
          </div>

          <div className="skills-hud" aria-live="polite">
            {inspectedSkill ? (
              <div
                className="skills-hud-card"
                style={{ '--ring-color': inspectedSkill.ring.color }}
              >
                <span className="skills-hud-eyebrow">
                  <span className="skills-chip-dot" aria-hidden="true" />
                  {inspectedSkill.ring.label}
                </span>
                <strong className="skills-hud-title">{inspectedSkill.item.name}</strong>
                <p className="skills-hud-copy">{inspectedSkill.item.summary}</p>
              </div>
            ) : activeRing ? (
              <div className="skills-hud-card" style={{ '--ring-color': activeRing.color }}>
                <span className="skills-hud-eyebrow">
                  <span className="skills-chip-dot" aria-hidden="true" />
                  Layer focused
                </span>
                <strong className="skills-hud-title">{activeRing.label}</strong>
                <p className="skills-hud-copy">{activeRing.note}</p>
              </div>
            ) : (
              <div className="skills-hud-card skills-hud-idle">
                <span className="skills-hud-eyebrow">
                  {viewMode === 'gallery'
                    ? `3D STUDIO GALLERY · ${flatSkills.length} MODELS`
                    : `SP_ CORE · ${flatSkills.length} SCULPTED TOOLS`}
                </span>
                <p className="skills-hud-copy">
                  Python, TypeScript, React, NestJS, Bun, Docker, AWS, Helm, Jenkins, MCP, RAG &amp; more.
                </p>
              </div>
            )}
          </div>
        </div>
      </Panel>

      <div className="skill-categories">
        {skillCategories.map((category) => {
          const ringId = CATEGORY_TO_RING[category.label];
          const isFocused = activeRingId !== null && activeRingId === ringId;
          return (
            <button
              key={category.label}
              type="button"
              className={`skill-category skill-category-btn${isFocused ? ' is-focused' : ''}`}
              onClick={() => handleCategoryClick(category.label)}
            >
              <h3>{category.label}</h3>
              <div className="skill-category-tags">
                {category.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </ContentSection>
  );
}

export default Skills;
