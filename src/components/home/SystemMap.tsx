import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import MaskedReveal from '@/components/experience/MaskedReveal';
import { hiddenMessages } from '@/lib/gridAnomaly';
import SystemMapDiagram from './SystemMapDiagram';

export default function SystemMap() {
  return (
    <GridShell id="system-map" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-5">
        <Reveal>
          <SectionLabel index="05">System map</SectionLabel>
          <MaskedReveal message={hiddenMessages.systemMap} className="mt-6">
            <h2 className="heading-section">
              Systems are
              <br />
              relationships,
              <br />
              not isolated
              <br />
              components.
            </h2>
            <p className="body mt-8 text-muted">
              A generalized architecture flow for secure ingestion, validation, processing, and
              delivery without disclosing private infrastructure.
            </p>
          </MaskedReveal>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
        <SystemMapDiagram />
      </div>
    </GridShell>
  );
}
