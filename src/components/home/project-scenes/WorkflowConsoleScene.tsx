import type { Project } from '@/data/types';
import ProjectScene from '../ProjectScene';

type WorkflowConsoleSceneProps = {
  project: Project;
};

const stages = ['REGISTER', 'RUN', 'STATUS', 'NOTIFY', 'REVIEW'];

export default function WorkflowConsoleScene({ project }: WorkflowConsoleSceneProps) {
  return (
    <ProjectScene
      project={project}
      sceneIndex="02"
      eyebrow="OPERATIONAL FLOW / CONTROLLED MOVEMENT"
      thesis="A system console for coordinating recurring jobs, operational checks, deployment notes and human-readable workflow status."
      role="Backend and workflow systems engineering"
      technologies={['Python', 'FastAPI', 'WebSockets', 'Automation', 'Docker', 'AWS']}
      tone="dark"
      layout="workflow"
    >
      <div className="workflow-strip">
        <div className="workflow-strip__rail" />
        <svg viewBox="0 0 100 42" aria-hidden="true">
          <path data-scene-path d="M8 20 H92" />
          <path data-scene-path className="workflow-strip__signal-path" d="M8 20 C24 20 26 10 40 10 S58 32 72 28 S84 20 92 20" />
          {stages.map((stage, index) => {
            const x = 8 + index * 21;
            return (
              <g key={stage} data-scene-node>
                <circle cx={x} cy="20" r={index === 2 ? '2.2' : '1.5'} />
                <text data-scene-label x={x} y={index % 2 === 0 ? 11 : 33}>
                  {stage}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="workflow-strip__states">
          <span>QUEUED</span>
          <span>RUNNING</span>
          <span>OBSERVED</span>
        </div>
      </div>
    </ProjectScene>
  );
}
