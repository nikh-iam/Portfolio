import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import MaskedReveal from '@/components/experience/MaskedReveal';
import { hiddenMessages } from '@/lib/gridAnomaly';
import CapabilityMatrixClient from './CapabilityMatrixClient';

export default function CapabilityMatrix() {
  return (
    <GridShell id="capabilities" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="04">Capability map</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <MaskedReveal message={hiddenMessages.capabilities}>
          <h2 className="heading-section">Capabilities measured by implementation.</h2>
          <p className="body-large mt-6 text-muted">
            Each capability is tied to real systems in the archive rather than a percentage or
            rating.
          </p>
        </MaskedReveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-12">
        <CapabilityMatrixClient />
      </div>
    </GridShell>
  );
}
