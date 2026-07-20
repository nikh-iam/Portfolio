import ArrowLink from '@/components/ui/ArrowLink';
import SectionLabel from '@/components/ui/SectionLabel';
import { getProjectBySlug } from '@/data/projects';
import MedicalImagingScene from './project-scenes/MedicalImagingScene';
import ThreatDetectionScene from './project-scenes/ThreatDetectionScene';
import WorkflowConsoleScene from './project-scenes/WorkflowConsoleScene';

const selectedSlugs = [
  'medical-imaging-infrastructure-blueprint',
  'automation-workflow-console',
  'secure-threat-detection-workflow',
] as const;

export default function SelectedSystemsScene() {
  const [medical, workflow, threat] = selectedSlugs.map((slug) => getProjectBySlug(slug));

  if (!medical || !workflow || !threat) {
    return null;
  }

  return (
    <section id="work" className="selected-systems page-container" aria-labelledby="work-title">
      <div className="selected-systems__intro">
        <div>
          <SectionLabel index="01">Selected Systems</SectionLabel>
        </div>
        <div>
          <h2 id="work-title" className="selected-systems__heading">
            SYSTEMS BUILT
            <br />
            FOR REAL
            <br />
            CONSTRAINTS.
          </h2>
        </div>
        <div className="selected-systems__intro-copy">
          <p>
            Selected engineering work across medical imaging, workflow automation and real-time
            detection systems.
          </p>
          <ArrowLink href="/archive">View full archive</ArrowLink>
        </div>
      </div>

      <div className="selected-systems__scenes">
        <MedicalImagingScene project={medical} />
        <WorkflowConsoleScene project={workflow} />
        <ThreatDetectionScene project={threat} />
      </div>
    </section>
  );
}
