'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Header, { type PortfolioTabId } from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { portfolioGridPatternProps } from '@/components/ui/interactive-grid-pattern';
const InteractiveGridPattern = dynamic(
  () => import('@/components/ui/interactive-grid-pattern').then((m) => m.InteractiveGridPattern),
  { ssr: false, loading: () => null }
);
import { Highlighter } from '@/components/ui/highlighter';
import BentoGrid from './BentoGrid';
import SkillsGrid from '../skills/components/SkillsGrid';
import ContactForm from '../contact/components/ContactForm';
import SocialLinks from '../contact/components/SocialLinks';
import { projects } from '@/data/data';
import { usePortfolioSettings } from '@/components/SettingsProvider';
const UniverseBackdrop = dynamic(() => import('./UniverseBackdrop'), { ssr: false, loading: () => null });

const tabs: PortfolioTabId[] = ['home', 'works', 'skills', 'contact'];
const WORKS_AUTO_ADVANCE_MS = 4500;

function getInitialTab(): PortfolioTabId {
  if (typeof window === 'undefined') return 'home';

  const value = new URLSearchParams(window.location.search).get('tab') as PortfolioTabId | null;
  return value && tabs.includes(value) ? value : 'home';
}

function WorksTab({ onContact }: { onContact: () => void }) {
  const [activeProject, setActiveProject] = useState(0);
  const [warping, setWarping] = useState(false);
  const project = projects[activeProject];
  const { playInterfaceTone } = usePortfolioSettings();

  const activateProject = (index: number) => {
    if (index === activeProject) return;
    playInterfaceTone('sector');
    setWarping(true);
    setActiveProject(index);
    window.setTimeout(() => setWarping(false), 420);
  };

  useEffect(() => {
    if (projects.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setActiveProject((current) => (current + 1) % projects.length);
    }, WORKS_AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-5xl flex-col px-4 pb-6 pt-24">
      <div className="mb-6">
        <span className="mono-label">System Archive</span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Featured <span className="text-gradient">Systems</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Architecture-focused work across realtime platforms, AI workflows, operational dashboards,
          backend systems, automation ideas, and domain-specific infrastructure.
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-4 lg:flex-row">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none lg:w-64 lg:flex-col lg:overflow-x-visible lg:pb-0 xl:w-72">
          {projects.map((item, index) => (
            <button
              key={item.id}
              onClick={() => activateProject(index)}
              className="works-tab-btn flex-shrink-0 text-left lg:flex-shrink"
              data-active={activeProject === index ? 'true' : 'false'}
            >
              <span className="project-node-orb" aria-hidden="true">
                <span />
              </span>
              <span className="mb-0.5 block font-mono text-[10px] text-accent/80">
                PRJ-0{item.id} {'//'} X:{42 + index * 7} Y:{89 - index * 6}
              </span>
              <span className="mb-0.5 block font-mono text-[10px] text-muted-foreground">
                {item.year} / {item.eyebrow || item.status}
              </span>
              <span className="line-clamp-2 text-sm font-bold leading-tight">{item.title}</span>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {item.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div
          className={`bento-card shimmer-card project-portal-card flex-1 overflow-hidden${warping ? ' is-warping' : ''}`}
          key={activeProject}
        >
          <div className="flex h-full flex-col">
            <div className="relative h-[200px] w-full overflow-hidden">
              <AppImage
                src={project.image}
                alt={project.imageAlt}
                fill
                className="object-cover works-detail-img"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="project-preview-frame" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-black/60">
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  0{project.id}
                </span>
              </div>
              <div className="absolute right-4 top-4">
                        <span className="mono-label rounded-full bg-black/60 px-2 py-1">
                  {project.status}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-3 p-5">
              <span className="mono-label text-[10px]">{project.eyebrow || project.status}</span>
              <h2 className="text-xl font-bold leading-snug text-foreground">{project.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

              <div className="system-detail-grid">
                <div>
                  <span className="mono-label text-[9px]">Problem</span>
                  <p>{project.problem}</p>
                </div>
                <div>
                  <span className="mono-label text-[9px]">Architecture</span>
                  <p>{project.architecture}</p>
                </div>
                <div>
                  <span className="mono-label text-[9px]">Ownership</span>
                  <p>{project.responsibilities}</p>
                </div>
                <div>
                  <span className="mono-label text-[9px]">Security</span>
                  <p>{project.security}</p>
                </div>
              </div>

              <div>
                <span className="mono-label text-[9px]">Workflow</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.workflows?.map((workflow) => (
                    <span key={workflow} className="project-tag">
                      {workflow}
                    </span>
                  ))}
                </div>
              </div>

              <div className="impact-note">
                <span className="mono-label text-[9px]">Impact</span>
                <p>{project.impact}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn text-sm"
                >
                  <Icon name="ArrowTopRightOnSquareIcon" size={15} />
                  View Repository
                </a>
                <button type="button" onClick={onContact} className="cta-btn-outline text-sm">
                  <Icon name="EnvelopeIcon" size={15} />
                  Discuss Similar System
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hire-nudge mt-4 p-5 text-center">
        <p className="mb-1 text-sm text-muted-foreground">Interested in working together?</p>
        <h2 className="mb-3 text-lg font-bold text-foreground">
          Let&apos;s design a system that <span className="text-gradient">holds up</span>
        </h2>
        <button type="button" onClick={onContact} className="cta-btn inline-flex">
          <Icon name="EnvelopeIcon" size={16} />
          Get in Touch
        </button>
      </div>
    </div>
  );
}

function ContactTab() {
  return (
    <div className="mx-auto min-h-[calc(100vh-7rem)] max-w-2xl px-4 pb-6 pt-24">
      <div className="mb-6">
        <span className="mono-label">Get in touch</span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Let&apos;s <span className="text-gradient">Connect</span>
        </h1>
        <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
          Open to new opportunities, collaborations, or just a good conversation about{' '}
          <Highlighter action="underline" color="var(--accent)">
            tech
          </Highlighter>
          .
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <SocialLinks />
        <div className="bento-card reveal-soft p-5 md:p-6">
          <h2 className="mb-1 text-lg font-bold text-foreground">Send a message</h2>
          <p className="mb-5 text-sm text-muted-foreground">
            Fill out the form below and I&apos;ll get back to you as soon as possible.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

export default function PortfolioTabs({ initialTab = 'home' }: { initialTab?: PortfolioTabId }) {
  const [activeTab, setActiveTab] = useState<PortfolioTabId>(initialTab);
  const [mounted, setMounted] = useState(false);
  const { playInterfaceTone } = usePortfolioSettings();

  useEffect(() => {
    const queryTab = getInitialTab();
    setActiveTab((current) => (queryTab !== current ? queryTab : current));
    setMounted(true);
  }, []);

  const changeTab = useCallback(
    (tab: PortfolioTabId) => {
      if (tab !== activeTab) playInterfaceTone(tab === 'works' ? 'warp' : 'click');
      setActiveTab(tab);
      const url = tab === 'home' ? '/' : `/?tab=${tab}`;
      window.history.replaceState(null, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeTab, playInterfaceTone]
  );

  const content = useMemo(() => {
    if (activeTab === 'works') return <WorksTab onContact={() => changeTab('contact')} />;
    if (activeTab === 'skills') {
      return (
        <div className="mx-auto min-h-[calc(100vh-7rem)] px-4 pb-16 pt-24">
          <SkillsGrid />
        </div>
      );
    }
    if (activeTab === 'contact') return <ContactTab />;
    return <BentoGrid onSkills={() => changeTab('skills')} />;
  }, [activeTab, changeTab]);

  return (
    <div className="grid-bg relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-100">
        <InteractiveGridPattern {...portfolioGridPatternProps} />
      </div>
      <UniverseBackdrop />
      <Header activeTab={activeTab} onTabChange={changeTab} />
      <main className="page-content">
        <div className={mounted ? 'tab-panel' : ''} key={activeTab}>
          {content}
        </div>
      </main>
      <Footer />
    </div>
  );
}
