import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { capabilities } from '@/data/capabilities';
import { experience } from '@/data/experience';
import { featuredProjects } from '@/data/projects';

export default function EngineeringProfile() {
  const current = experience.find((item) => item.isPresent);
  const workingWith = capabilities
    .filter((item) => item.featured)
    .map((item) => item.name)
    .slice(0, 7);
  const focus = [
    'Backend systems',
    'Healthcare infrastructure',
    'Cloud architecture',
    'Applied AI',
  ];

  return (
    <GridShell id="profile" gridClassName="gap-y-12">
      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <SectionLabel index="03">Engineering profile</SectionLabel>
        <div className="mt-6">
          <SignalHeadline
            id="profile"
            visibleLines={[
              'I design the infrastructure',
              'behind clinical workflows,',
              'secure data movement',
              'and intelligent systems.',
            ]}
            alternateLines={[
              '"It works locally"',
              'is a test result,',
              'not a deployment',
              'strategy.',
            ]}
            className="heading-section profile-signal"
            lineClassName="profile-signal__line"
            radius={220}
            alternateScale={0.82}
          />
        </div>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10">
        <div className="space-y-10 border-t border-line pt-5">
          <div>
            <p className="metadata text-muted">Focus</p>
            <ul className="body mt-3 space-y-1 text-foreground">
              {focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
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

      <div className="metadata-row col-span-4 md:col-span-8 lg:col-span-12">
        <p className="metadata col-span-2 text-muted md:col-span-2">
          Selected projects / {featuredProjects.length.toString().padStart(2, '0')}
        </p>
        <p className="metadata col-span-2 text-muted md:col-span-2">
          Capability groups / {new Set(capabilities.map((item) => item.category)).size}
        </p>
        <p className="metadata col-span-4 text-muted md:col-span-3 lg:col-start-10">
          Real-time services / Secure ingestion / Applied computer vision
        </p>
      </div>
    </GridShell>
  );
}
