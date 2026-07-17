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
          <div className="border-y border-line py-8 md:py-12 lg:py-16">
            <p className="numeric-index text-signal">01</p>
            <div className="mt-10">
              <SignalHeadline
                id="principles"
                visibleLines={['Systems should', 'fail predictably.']}
                alternateLines={['Chaos belongs', 'in weekends,', 'not releases.']}
                className="display-lg max-w-[13ch] uppercase"
                radius={230}
                alternateScale={0.84}
              />
            </div>
            <p className="body-large mt-8 max-w-[36ch] text-muted">
              Clear failure paths make detection, recovery and operation safer.
            </p>
          </div>
        </Reveal>
      </div>
    </GridShell>
  );
}
