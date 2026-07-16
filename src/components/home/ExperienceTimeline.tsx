import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { experience } from '@/data/experience';

export default function ExperienceTimeline() {
  return (
    <GridShell id="experience">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <SectionLabel index="06">Experience</SectionLabel>
        <h2 className="heading-section mt-6">Work shaped by production systems.</h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <div className="space-y-8">
          {experience.map((entry) => (
            <article key={`${entry.company}-${entry.role}`} className="border-t border-line pt-5">
              <p className="numeric-index">{entry.period}</p>
              <h3 className="heading-card mt-4">{entry.company}</h3>
              <p className="metadata mt-2 text-muted">
                {entry.role} / {entry.location}
              </p>
              <p className="body mt-4 text-muted">{entry.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
