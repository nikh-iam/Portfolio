import type { Project } from '@/data/types';
import ProjectScene from '../ProjectScene';

type MedicalImagingSceneProps = {
  project: Project;
};

export default function MedicalImagingScene({ project }: MedicalImagingSceneProps) {
  return (
    <ProjectScene
      project={project}
      sceneIndex="01"
      eyebrow="CLINICAL INFRASTRUCTURE / ARCHITECTURE PLATE"
      thesis="A secure imaging architecture for DICOM ingestion, de-identification, storage, PACS integration and clinical review."
      role="Backend and infrastructure engineering"
      technologies={['Python', 'FastAPI', 'DICOM', 'Orthanc', 'AWS', 'Docker']}
      tone="light"
      layout="medical"
      pinVisual
    >
      <div className="medical-plate">
        <div className="medical-plate__header">
          <span>IMAGING FLOW / SANITIZED</span>
          <span>DICOM / PACS / REVIEW</span>
        </div>
        <svg viewBox="0 0 100 62" role="img" aria-label="Generalized medical imaging architecture flow">
          <path data-scene-path d="M8 19 H28 L43 36 H61 L76 23 H92" />
          <path data-scene-path d="M43 36 V52 H76" />
          {[
            ['CLIENT', 8, 19],
            ['INGEST', 28, 19],
            ['VALIDATE', 43, 36],
            ['ARCHIVE', 61, 36],
            ['VIEWER', 76, 23],
            ['AUDIT', 76, 52],
            ['API', 92, 23],
          ].map(([label, x, y]) => (
            <g key={label} data-scene-node>
              <circle cx={Number(x)} cy={Number(y)} r="1.6" />
              <text data-scene-label x={Number(x)} y={Number(y) - 4}>
                {label}
              </text>
            </g>
          ))}
        </svg>
        <div className="medical-plate__footer">
          <span>VALIDATE</span>
          <span>QUARANTINE</span>
          <span>STORE</span>
          <span>REVIEW</span>
        </div>
      </div>
    </ProjectScene>
  );
}
