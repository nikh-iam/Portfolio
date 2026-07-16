'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { skills } from '@/data/data';

export default function SkillsGrid() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory);

  const activeSkill = skills.find((s) => s.name === activeCard);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <span className="mono-label">Expertise</span>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mt-2">
          Tech <span className="text-gradient">Stack</span>
        </h1>
        <p className="text-muted-foreground mt-2 text-sm max-w-lg">
          Click any card to inspect system usage, expertise depth, and where the capability fits.
        </p>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {['All', 'Frontend', 'Backend', 'AI / ML', 'Database', 'Design'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="skills-filter-btn"
            data-active={activeCategory === cat ? 'true' : 'false'}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="skills-constellation flex flex-col lg:flex-row gap-6">
        {/* Skills grid */}
        <div className="skill-starfield flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filtered.map((skill, i) => (
            <button
              key={skill.name}
              onClick={() => setActiveCard(activeCard === skill.name ? null : skill.name)}
              className="skill-card"
              data-active={activeCard === skill.name ? 'true' : 'false'}
              style={
                {
                  animationDelay: `${i * 0.06}s`,
                  borderColor: activeCard === skill.name ? skill.color + '80' : undefined,
                  boxShadow: activeCard === skill.name ? `0 0 20px ${skill.color}30` : undefined,
                  '--skill-color': skill.color,
                  '--star-delay': `${i * 0.16}s`,
                } as React.CSSProperties
              }
              aria-label={`View ${skill.label} details`}
            >
              <div className="flex flex-col items-center gap-2 p-4">
                <div
                  className="skill-icon-wrap"
                  style={{ background: `${skill.color}18`, borderColor: `${skill.color}30` }}
                >
                  <AppImage
                    src={skill.icon}
                    alt={`${skill.label} icon`}
                    width={32}
                    height={32}
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <span className="text-foreground text-xs font-bold font-mono text-center leading-tight">
                  {skill.label}
                </span>
                <span className="text-muted-foreground text-[10px] font-mono">
                  {skill.yearsExp}
                </span>
                {/* Level dots */}
                <div className="flex gap-1 mt-0.5">
                  {Array.from({ length: 5 }).map((_, d) => (
                    <span
                      key={d}
                      className="skill-dot"
                      style={{
                        background: d < skill.level ? skill.color : 'rgba(255,255,255,0.1)',
                        boxShadow: d < skill.level ? `0 0 6px ${skill.color}80` : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div
          className="lg:w-72 xl:w-80 skill-detail-panel"
          style={{
            opacity: activeSkill ? 1 : 0.4,
            transform: activeSkill ? 'translateX(0)' : 'translateX(8px)',
          }}
        >
          {activeSkill ? (
            <div className="p-5 flex flex-col gap-4 h-full">
              {/* Skill header */}
              <div className="flex items-center gap-3">
                <div
                  className="skill-icon-wrap"
                  style={{
                    background: `${activeSkill.color}20`,
                    borderColor: `${activeSkill.color}40`,
                  }}
                >
                  <AppImage
                    src={activeSkill.icon}
                    alt={`${activeSkill.label} icon`}
                    width={32}
                    height={32}
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <div>
                  <h2 className="text-foreground font-bold text-lg leading-tight">
                    {activeSkill.label}
                  </h2>
                  <span className="mono-label" style={{ color: activeSkill.color }}>
                    {activeSkill.category}
                  </span>
                </div>
              </div>

              {/* Expertise bar */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-muted-foreground text-xs font-mono">Expertise</span>
                  <span
                    className="text-xs font-bold font-mono"
                    style={{ color: activeSkill.color }}
                  >
                    {
                      ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'][
                        activeSkill.level
                      ]
                    }
                  </span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full skill-bar-fill"
                    style={{
                      width: `${(activeSkill.level / 5) * 100}%`,
                      background: `linear-gradient(90deg, ${activeSkill.color}80, ${activeSkill.color})`,
                    }}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {activeSkill.description}
              </p>

              {/* Projects used in */}
              <div>
                <h3 className="text-foreground text-xs font-bold font-mono uppercase tracking-wider mb-2">
                  Used In Systems
                </h3>
                <div className="flex flex-col gap-2">
                  {activeSkill.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="skill-project-item"
                      style={{ borderLeftColor: activeSkill.color + '80' }}
                    >
                      <p className="text-foreground text-xs font-bold">{proj.name}</p>
                      <p className="text-muted-foreground text-[11px] mt-0.5">{proj.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/works" className="cta-btn-outline text-xs mt-auto justify-center">
                <Icon name="BriefcaseIcon" size={13} />
                See Systems
              </Link>
            </div>
          ) : (
            <div className="p-5 flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Icon name="CursorArrowRaysIcon" size={22} className="text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm">
                Click a skill card to explore details, project usage, and expertise level.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CTA nudge */}
      <div className="hire-nudge mt-10 p-6 text-center">
        <p className="text-muted-foreground text-sm mb-1">Want to build something together?</p>
        <h2 className="text-foreground font-bold text-xl mb-4">
          Let&apos;s put these capabilities into a{' '}
          <span className="text-gradient">reliable system</span>
        </h2>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/contact" className="cta-btn text-sm">
            <Icon name="EnvelopeIcon" size={15} />
            Get in Touch
          </Link>
          <Link href="/works" className="cta-btn-outline text-sm">
            <Icon name="BriefcaseIcon" size={15} />
            View Systems
          </Link>
        </div>
      </div>
    </div>
  );
}
