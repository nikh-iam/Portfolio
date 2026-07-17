import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import DomainOperatingMapClient from './DomainOperatingMapClient';

export default function DomainOperatingMap() {
  return (
    <GridShell id="capabilities" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="04">Domain map</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section max-w-[11ch]">
          Systems built
          <br />
          across
          <br />
          connected
          <br />
          domains.
        </h2>
        <p className="body-large mt-6 max-w-[54ch] text-muted">
          Each domain is connected to the platforms, workflows and engineering decisions where it
          was applied.
        </p>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-12">
        <DomainOperatingMapClient />
      </div>
    </GridShell>
  );
}
