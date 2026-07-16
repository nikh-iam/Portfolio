import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { capabilities } from '@/data/capabilities';

export default function CapabilityMatrix() {
  return (
    <GridShell id="capabilities">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="04">Capability map</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <h2 className="heading-section">Capabilities measured by implementation.</h2>
        <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <article key={capability.name} className="bg-background p-4">
              <p className="metadata text-signal">{capability.category}</p>
              <h3 className="heading-card mt-4">{capability.name}</h3>
              <p className="body mt-4 text-muted">Used in {capability.usedIn.join(' / ')}</p>
            </article>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
