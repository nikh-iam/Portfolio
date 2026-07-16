import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';

const steps = [
  'Client',
  'Secure ingestion',
  'Validation',
  'Processing',
  'Storage',
  'PACS / API / Viewer',
];

export default function SystemMap() {
  return (
    <GridShell id="system-map">
      <div className="col-span-4 md:col-span-8 lg:col-span-5">
        <SectionLabel index="05">Architecture interlude</SectionLabel>
        <h2 className="heading-section mt-6">
          Systems are relationships, not isolated components.
        </h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
        <ol className="space-y-0 border-t border-line">
          {steps.map((step, index) => (
            <li key={step} className="grid grid-cols-[4rem_1fr] border-b border-line py-5">
              <span className="numeric-index">0{index + 1}</span>
              <span className="body-large">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </GridShell>
  );
}
