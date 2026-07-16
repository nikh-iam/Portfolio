import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';

const principles = [
  'Security is architecture, not a final check.',
  'Observability is part of the product.',
  'Systems should fail predictably.',
  'Scale begins with clear boundaries.',
];

export default function Principles() {
  return (
    <GridShell id="principles">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="07">Principles</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <div className="grid gap-px border border-line bg-line md:grid-cols-2">
          {principles.map((principle, index) => (
            <article key={principle} className="bg-background p-5 md:min-h-48">
              <p className="numeric-index">0{index + 1}</p>
              <h2 className="heading-card mt-8 uppercase">{principle}</h2>
            </article>
          ))}
        </div>
      </div>
    </GridShell>
  );
}
