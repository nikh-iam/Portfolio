import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { experience } from '@/data/experience';

const systemAreasByRole: Record<string, string[]> = {
  'Software Engineer': [
    'Healthcare platform infrastructure',
    'Medical imaging workflows',
    'Backend APIs',
    'Secure cloud services',
  ],
  'Engineer Trainee': ['React', 'Angular', 'Java', 'SQL'],
};

export default function ExperienceTimeline() {
  return (
    <GridShell id="experience" gridClassName="gap-y-12">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <Reveal>
          <SectionLabel index="05">Experience</SectionLabel>
          <div className="mt-6">
            <SignalHeadline
              id="experience"
              visibleLines={['Work shaped by', 'production', 'systems.']}
              alternateLines={['Production', 'taught what', 'documentation', 'missed.']}
              className="heading-section experience-signal"
              radius={210}
              alternateScale={0.88}
            />
          </div>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <div className="border-t border-line">
          {experience.map((entry, index) => (
            <Reveal
              as="article"
              key={`${entry.company}-${entry.role}`}
              delay={index * 0.08}
              className="group grid gap-5 border-b border-line py-6 transition-colors duration-300 hover:border-line-strong md:grid-cols-8"
            >
              <div className="md:col-span-2">
                <p className={entry.isPresent ? 'numeric-index' : 'metadata text-muted'}>
                  {entry.period.replace(' - ', '—')}
                </p>
              </div>
              <div className="md:col-span-3">
                <h3 className="heading-card">{entry.company}</h3>
                <p className="metadata mt-2 text-muted">
                  {entry.role} / {entry.location}
                </p>
              </div>
              <div className="md:col-span-3">
                <p className="body text-muted">{entry.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(systemAreasByRole[entry.role] ?? []).map((area) => (
                    <span
                      key={area}
                      className="metadata border border-line px-2 py-1 text-muted group-hover:border-line-strong"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
