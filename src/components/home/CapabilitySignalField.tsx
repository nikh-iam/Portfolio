import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import CapabilitySignalFieldClient from './CapabilitySignalFieldClient';

export default function CapabilitySignalField() {
  return (
    <GridShell id="capabilities" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="04">Capability field</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section max-w-[12ch]">Where capability becomes evidence.</h2>
        <p className="body-large mt-6 max-w-[54ch] text-muted">
          Capabilities are mapped to the systems where they were used, so the section reads as
          implementation evidence instead of a skills table.
        </p>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-12">
        <CapabilitySignalFieldClient />
      </div>
    </GridShell>
  );
}
