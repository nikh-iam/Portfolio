import GridShell from '@/components/layout/GridShell';
import MaskedReveal from '@/components/experience/MaskedReveal';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { hiddenMessages } from '@/lib/gridAnomaly';

const principles = [
  {
    statement: 'Security is architecture, not a final check.',
    support: 'Trust starts in boundaries, data movement, and deployment decisions.',
  },
  {
    statement: 'Observability is part of the product.',
    support: 'A system should explain its state to the people operating it.',
  },
  {
    statement: 'Systems should fail predictably.',
    support: 'Clear failure paths make recovery faster and safer.',
  },
  {
    statement: 'Scale begins with clear boundaries.',
    support: 'Interfaces and ownership matter before raw capacity does.',
  },
];

export default function Principles() {
  return (
    <GridShell id="principles" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-3">
        <SectionLabel index="07">Principles</SectionLabel>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-9">
        <MaskedReveal message={hiddenMessages.principles}>
          <div className="grid border-t border-line md:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal
                as="article"
                key={principle.statement}
                delay={index * 0.08}
                className="group border-b border-line py-6 transition-colors hover:border-signal md:min-h-56 md:px-6 md:odd:border-r"
              >
                <p className="numeric-index transition-transform duration-300 group-hover:translate-x-2">
                  0{index + 1}
                </p>
                <h2 className="heading-card mt-10 max-w-[16ch] uppercase">{principle.statement}</h2>
                <p className="body mt-6 text-muted">{principle.support}</p>
              </Reveal>
            ))}
          </div>
        </MaskedReveal>
      </div>
    </GridShell>
  );
}
