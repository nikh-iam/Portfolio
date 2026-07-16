import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { capabilities } from '@/data/capabilities';
import { experience } from '@/data/experience';

export default function EngineeringProfile() {
  const current = experience.find((item) => item.isPresent);
  const workingWith = capabilities.slice(0, 8).map((item) => item.name);

  return (
    <GridShell id="profile">
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <SectionLabel index="03">Engineering profile</SectionLabel>
        <h2 className="heading-section mt-6">
          I design the infrastructure behind secure data movement and intelligent systems.
        </h2>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
        <div className="space-y-8">
          <div>
            <p className="metadata text-muted">Currently</p>
            <p className="body mt-3 text-foreground">
              {current?.role}
              <br />
              {current?.company}
            </p>
          </div>
          <div>
            <p className="metadata text-muted">Working with</p>
            <p className="body mt-3 text-foreground">{workingWith.join(' / ')}</p>
          </div>
        </div>
      </div>
    </GridShell>
  );
}
