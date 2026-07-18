'use client';

import LogoLoop, { type LogoNodeItem } from '@/components/ui/LogoLoop';
import { skillGroups, type PortfolioSkill, type SkillGroup } from '@/data/skills';

const skillDisplayLabels: Record<string, string> = {
  'backend-engineer': 'BACKEND ENGINEER',
  python: 'PYTHON',
  'healthcare-it': 'HEALTHCARE INFORMATION TECHNOLOGY',
  aws: 'AWS',
  'medical-imaging': 'MEDICAL IMAGING',
  'rest-apis': 'REST APIs',
  microservices: 'MICROSERVICES',
  'system-design': 'SYSTEM DESIGN',
  'computer-vision': 'COMPUTER VISION',
  authentication: 'AUTHENTICATION',
  'api-design': 'API DESIGN',
  'docker-compose': 'DOCKER COMPOSE',
  docker: 'DOCKER',
  sqlalchemy: 'SQLALCHEMY',
  mysql: 'MYSQL',
  sql: 'SQL',
  git: 'GIT',
  linux: 'LINUX',
  react: 'REACT.JS',
  java: 'JAVA',
};

type TechnologyItem = {
  index: string;
  label: string;
  group: string;
  skill: PortfolioSkill;
};

const loopBands = [
  [
    'backend-engineer',
    'python',
    'rest-apis',
    'microservices',
    'api-design',
    'sqlalchemy',
    'system-design',
  ],
  [
    'healthcare-it',
    'medical-imaging',
    'authentication',
    'computer-vision',
    'aws',
    'docker',
    'linux',
  ],
  ['docker-compose', 'mysql', 'sql', 'git', 'react', 'java'],
];

function flattenSkills() {
  const byId = new Map<string, { skill: PortfolioSkill; group: SkillGroup }>();
  skillGroups.forEach((group) => {
    group.skills.forEach((skill) => byId.set(skill.id, { skill, group }));
  });

  return loopBands.map((band) =>
    band
      .map((id) => byId.get(id))
      .filter((item): item is { skill: PortfolioSkill; group: SkillGroup } => Boolean(item))
      .map(({ skill, group }, index) => ({
        index: String(index + 1).padStart(2, '0'),
        label: skillDisplayLabels[skill.id] ?? skill.name.toUpperCase(),
        group: group.title,
        skill,
      }))
  );
}

function TechnologyBlock({
  item,
  direction,
}: {
  item: TechnologyItem;
  direction?: 'left' | 'right';
}) {
  return (
    <span
      className="technology-loop-item__inner"
      data-fill-origin={direction === 'right' ? 'right' : 'left'}
    >
      <span className="technology-loop-index">{item.index}</span>
      <span className="technology-loop-name">{item.label}</span>
      <span className="technology-loop-group">{item.group}</span>
    </span>
  );
}

function toLogoItems(items: TechnologyItem[], direction: 'left' | 'right'): LogoNodeItem[] {
  return items.map((item) => ({
    title: item.label,
    node: <TechnologyBlock item={item} direction={direction} />,
  }));
}

export default function EngineeringSkillsArchiveClient() {
  const [firstBand, secondBand, thirdBand] = flattenSkills();
  const allSkills = skillGroups.flatMap((group) =>
    group.skills.map((skill) => ({
      group,
      skill,
      label: skillDisplayLabels[skill.id] ?? skill.name.toUpperCase(),
    }))
  );

  return (
    <div className="technology-archive">
      <div className="technology-archive__meta metadata">
        <span>Inventory / 20 technologies</span>
        <span>Backend / Healthcare / Cloud / AI</span>
      </div>

      <div className="technology-loops" aria-label="Engineering skills and technologies">
        <LogoLoop
          items={toLogoItems(firstBand, 'left')}
          ariaLabel="Engineering skills and technologies"
          direction="left"
          speed={54}
          hoverSpeed={10}
          logoHeight={28}
          gap={24}
          fadeOut
          fadeOutColor="#080808"
        />
        <LogoLoop
          items={toLogoItems(secondBand, 'right')}
          ariaLabel="Engineering skills and technologies"
          direction="right"
          speed={42}
          hoverSpeed={10}
          logoHeight={28}
          gap={24}
          fadeOut
          fadeOutColor="#080808"
        />
        <LogoLoop
          items={toLogoItems(thirdBand, 'left')}
          ariaLabel="Engineering skills and technologies"
          direction="left"
          speed={34}
          hoverSpeed={8}
          logoHeight={28}
          gap={24}
          fadeOut
          fadeOutColor="#080808"
        />
      </div>

      <div className="technology-static" aria-label="Engineering skills and technologies">
        {skillGroups.map((group) => (
          <section key={group.index} className="technology-static__group">
            <p className="metadata text-muted">
              {group.index} / {group.title}
            </p>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.id}>
                  <span>{skillDisplayLabels[skill.id] ?? skill.name.toUpperCase()}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="technology-archive__index" aria-hidden="true">
        {allSkills.map(({ skill, label }) => (
          <span key={skill.id}>{label}</span>
        ))}
      </div>
    </div>
  );
}
