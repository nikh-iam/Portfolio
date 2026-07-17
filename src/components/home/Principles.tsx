import MaskedReveal from '@/components/experience/MaskedReveal';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { principleAnomaly } from '@/lib/gridAnomaly';

export default function Principles() {
  return (
    <GridShell id="principles" gridClassName="gap-y-10 items-start">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="07">Principle</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <Reveal>
          <MaskedReveal message={principleAnomaly} className="principle-mask">
            <div className="border-y border-line py-8 md:py-12 lg:py-16">
              <p className="numeric-index text-signal">01</p>
              <h2 className="display-lg mt-10 max-w-[11ch] uppercase">
                Systems should
                <br />
                fail predictably.
              </h2>
              <p className="body-large mt-8 max-w-[36ch] text-muted">
                Clear failure paths make detection, recovery and operation safer.
              </p>
            </div>
          </MaskedReveal>
        </Reveal>
      </div>
    </GridShell>
  );
}
