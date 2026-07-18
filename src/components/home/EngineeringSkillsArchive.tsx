import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import EngineeringSkillsArchiveClient from './EngineeringSkillsArchiveClient';

export default function EngineeringSkillsArchive() {
  return (
    <GridShell id="capabilities" className="skills-section" gridClassName="gap-y-6 md:gap-y-7">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <Reveal>
          <SectionLabel index="04">Skills archive</SectionLabel>
          <h2 className="heading-section mt-5 max-w-[10ch]">
            Tools for
            <br />
            building
            <br />
            production
            <br />
            systems.
          </h2>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-5">
        <Reveal delay={0.08}>
          <p className="body-large max-w-[52ch] text-muted">
            Technologies used across backend platforms, healthcare workflows, cloud infrastructure,
            security and applied computer vision.
          </p>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-12 lg:mt-2">
        <EngineeringSkillsArchiveClient />
      </div>
    </GridShell>
  );
}
