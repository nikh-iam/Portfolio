import SignalHeadline from '@/components/experience/SignalHeadline';
import SectionLabel from '@/components/ui/SectionLabel';
import EngineeringPracticeClient from './EngineeringPracticeClient';

const practiceAreas = [
  {
    id: 'backend',
    index: '01',
    title: 'Secure backend platforms',
    description:
      'APIs, authentication, workflow orchestration and data boundaries designed for production healthcare systems.',
    nodes: ['API', 'AUTH', 'WORKFLOW'],
  },
  {
    id: 'imaging',
    index: '02',
    title: 'Medical imaging workflows',
    description:
      'Secure ingestion, validation, de-identification, storage, PACS integration and clinical review paths.',
    nodes: ['INGEST', 'VALIDATE', 'PACS', 'VIEWER'],
  },
  {
    id: 'cloud',
    index: '03',
    title: 'Cloud infrastructure',
    description:
      'AWS compute, storage, shared file systems, serverless services and containerized deployment foundations.',
    nodes: ['EC2', 'S3', 'EFS', 'DOCKER'],
  },
  {
    id: 'vision',
    index: '04',
    title: 'Applied computer vision',
    description:
      'Recognition, vector search, liveness and inference systems integrated into operational applications.',
    nodes: ['CAMERA', 'MODEL', 'SEARCH', 'RESULT'],
  },
] as const;

export type PracticeArea = (typeof practiceAreas)[number];

export default function EngineeringPractice() {
  return (
    <section
      id="profile"
      className="engineering-practice page-container"
      data-cursor-surface="light"
      aria-labelledby="practice-title"
    >
      <div className="engineering-practice__grid">
        <div className="engineering-practice__label">
          <SectionLabel index="03">Engineering Practice</SectionLabel>
        </div>

        <div className="engineering-practice__headline" data-practice-headline>
          <SignalHeadline
            id="profile"
            as="h2"
            visibleLines={[
              'I design the infrastructure',
              'behind clinical workflows,',
              'secure data movement',
              'and intelligent systems.',
            ]}
            alternateLines={[
              'I design systems that',
              'move data securely because',
              'HIPAA lawyers are terrifying',
              'and I look bad in orange.',
            ]}
            className="engineering-practice__title"
            radius={230}
          />
          <p id="practice-title" className="sr-only">
            Engineering Practice
          </p>
        </div>

        <EngineeringPracticeClient areas={practiceAreas} />
      </div>
    </section>
  );
}
