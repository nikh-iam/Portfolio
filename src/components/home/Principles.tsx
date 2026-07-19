import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';

export default function Principles() {
  return (
    <GridShell id="principles" gridClassName="gap-y-10 items-start">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="06">Principle</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <Reveal>
          <div className="py-8 md:py-10 lg:py-12">
            <p className="numeric-index text-signal">01</p>
            <div className="mt-8">
              <SignalHeadline
                id="principles"
                visibleLines={['Systems should', 'fail predictably.']}
                alternateLines={['Systems should fail', 'right after my', 'shift ends.']}
                className="display-lg max-w-[13ch] uppercase"
                radius={230}
              />
            </div>
            <p className="body-large mt-6 max-w-[36ch] text-muted">
              Clear failure paths make detection, recovery and operation safer.
            </p>
          </div>
        </Reveal>
      </div>
    </GridShell>
  );
}
