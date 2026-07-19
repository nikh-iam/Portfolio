import Image from 'next/image';
import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Project } from '@/data/types';

type ProjectGalleryProps = {
  project: Project;
};

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const media = project.gallery?.filter((item) => item.src) ?? [];

  if (!media.length) return null;

  return (
    <GridShell id="gallery" gridClassName="gap-y-8">
      <div className="col-span-4 md:col-span-3">
        <SectionLabel index="12">Gallery</SectionLabel>
      </div>
      <div className="col-span-4 grid gap-6 md:col-span-8 lg:col-span-9">
        {media.map((item) => (
          <figure key={item.src}>
            <div className="relative aspect-[16/9] overflow-hidden bg-surface">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                className="object-cover grayscale"
              />
            </div>
            {item.caption ? (
              <figcaption className="metadata mt-3 text-muted">{item.caption}</figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </GridShell>
  );
}
