import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { profile } from '@/data/profile';

export default function Hero() {
  return (
    <GridShell id="hero" className="min-h-[calc(100vh-4rem)] border-t-0 pt-16">
      <div className="col-span-4 md:col-span-8 lg:col-span-10">
        <SectionLabel index="01">Portfolio</SectionLabel>
        <h1 className="display-xl mt-8 max-w-[11ch]">
          Nikhil
          <br />A Mathew
        </h1>
      </div>
      <div className="col-span-4 md:col-span-5 lg:col-span-5 lg:col-start-7">
        <p className="body-large">Engineering secure systems for the real world. {profile.bio}</p>
      </div>
      <div className="metadata-row col-span-4 md:col-span-8 lg:col-span-12">
        <p className="metadata col-span-2 text-muted md:col-span-2">Trivandrum, India</p>
        <p className="metadata col-span-2 text-muted md:col-span-2">2025-Present</p>
        <p className="metadata col-span-4 text-signal md:col-span-3 md:col-start-6">
          {profile.availability}
        </p>
      </div>
    </GridShell>
  );
}
