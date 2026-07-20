import type { Project } from '@/data/types';
import ProjectScene from '../ProjectScene';

type ThreatDetectionSceneProps = {
  project: Project;
};

export default function ThreatDetectionScene({ project }: ThreatDetectionSceneProps) {
  return (
    <ProjectScene
      project={project}
      sceneIndex="03"
      eyebrow="REALTIME DETECTION / ALERT PATH"
      thesis="A real-time detection workflow that pairs browser-side signals with backend classification, alert delivery and operational review paths."
      role="Applied AI and backend integration"
      technologies={['Python', 'FastAPI', 'Computer Vision', 'WebSockets', 'AWS', 'React']}
      tone="dark"
      layout="threat"
    >
      <div className="threat-field">
        <svg viewBox="0 0 100 70" role="img" aria-label="Generalized threat detection workflow">
          <path data-scene-path d="M8 46 C22 38 28 20 43 24 S61 42 72 30 S83 18 93 25" />
          <path data-scene-path d="M43 24 L54 52 L74 52" />
          <path data-scene-path className="threat-field__alert-path" d="M72 30 L86 47 L94 47" />
          {[
            ['BROWSER', 8, 46],
            ['SIGNAL', 43, 24],
            ['CLASSIFIER', 72, 30],
            ['REVIEW', 74, 52],
            ['ALERT', 94, 47],
          ].map(([label, x, y]) => (
            <g key={label} data-scene-node>
              <circle cx={Number(x)} cy={Number(y)} r={label === 'ALERT' ? '2.4' : '1.6'} />
              <text data-scene-label x={Number(x)} y={Number(y) - 5}>
                {label}
              </text>
            </g>
          ))}
        </svg>
        <div className="threat-field__boundary threat-field__boundary--client">CLIENT</div>
        <div className="threat-field__boundary threat-field__boundary--backend">BACKEND</div>
      </div>
    </ProjectScene>
  );
}
