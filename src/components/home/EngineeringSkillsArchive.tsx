import GridShell from '@/components/layout/GridShell';
import SignalHeadline from '@/components/experience/SignalHeadline';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import EngineeringSkillsArchiveClient from './EngineeringSkillsArchiveClient';

export default function EngineeringSkillsArchive() {
  return (
    <GridShell id="capabilities" className="skills-section" gridClassName="gap-y-5 md:gap-y-6">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <Reveal>
          <SectionLabel index="04">Skills archive</SectionLabel>
          <div className="mt-5">
            <SignalHeadline
              id="skills"
              visibleLines={['Tools for', 'building', 'production', 'systems.']}
              alternateLines={['Tools for', 'fixing production', 'at', '3 AM.']}
              className="heading-section max-w-[10ch]"
              radius={210}
            />
          </div>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
        <Reveal delay={0.08}>
          <p className="body-large max-w-[52ch] text-muted">
            Technologies used across backend platforms, healthcare workflows, cloud infrastructure,
            security and applied computer vision.
          </p>
        </Reveal>
        <div className="mt-6 md:mt-7">
          <EngineeringSkillsArchiveClient />
        </div>
      </div>
    </GridShell>
  );
}
