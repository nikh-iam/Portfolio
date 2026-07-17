import Image from 'next/image';
import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import ParallaxMedia from '@/components/motion/ParallaxMedia';
import { profile } from '@/data/profile';
import { experience } from '@/data/experience';
import HeroReveal from './HeroReveal';

export default function Hero() {
  const current = experience.find((item) => item.isPresent);

  return (
    <GridShell
      id="hero"
      className="min-h-[calc(100svh-3.5rem)] border-t-0 pb-16 pt-10 md:pt-14"
      gridClassName="items-end gap-y-8"
    >
      <div className="metadata-row col-span-4 !border-t-0 !pt-0 md:col-span-8 lg:col-span-12">
        <p className="metadata col-span-2 text-muted md:col-span-2">01 / Portfolio</p>
        <p className="metadata col-span-4 text-muted md:col-span-2">{profile.role}</p>
        <p className="metadata col-span-2 text-muted md:col-span-2">{profile.location}</p>
        <p className="metadata col-span-4 text-signal md:col-span-3 lg:col-start-10">
          {current ? `Currently at ${current.company}` : profile.availability}
        </p>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-8">
        <HeroReveal>
          <h1 className="hero-name max-w-[10ch]">
            <span className="block">Nikhil</span>
            <span className="hero-name-outline block">A Mathew</span>
          </h1>
        </HeroReveal>
      </div>

      <div className="col-span-4 md:col-span-4 md:col-start-5 lg:col-span-3 lg:col-start-10 lg:row-span-2">
        <HeroReveal delay={0.08}>
          <ParallaxMedia distance={18}>
            <figure className="relative aspect-[4/5] max-h-[34rem] overflow-hidden bg-surface md:aspect-[5/6] lg:aspect-[4/5]">
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 45vw, 25vw"
                  className="object-cover object-[52%_22%] grayscale"
                />
              ) : null}
              <div className="absolute left-0 top-0 h-px w-16 bg-signal" aria-hidden="true" />
              <div className="absolute right-3 top-3 text-right">
                <p className="metadata text-background mix-blend-difference">03.21 / IST</p>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-background/82 p-3">
                <p className="metadata text-foreground">{profile.availability}</p>
              </div>
            </figure>
          </ParallaxMedia>
        </HeroReveal>
      </div>

      <div className="col-span-4 mt-8 md:col-span-6 md:col-start-2 lg:col-span-7 lg:col-start-2">
        <HeroReveal delay={0.12}>
          <SignalHeadline
            id="hero"
            as="p"
            visibleLines={['Engineering', 'secure systems', 'for the', 'real world.']}
            alternateLines={['Built for', 'when the', 'happy path', 'disappears.']}
            className="hero-statement"
            radius={220}
            alternateScale={0.92}
          />
        </HeroReveal>
      </div>

      {/* <div className="col-span-4 md:col-span-5 lg:col-span-5 lg:col-start-7">
        <HeroReveal delay={0.18}>
          <p className="body-large max-w-[48ch] text-muted">{profile.bio}</p>
          <a
            className="metadata mt-8 inline-block text-foreground hover:text-signal"
            href="#work"
            data-cursor="project"
          >
            View selected work -&gt;
          </a>
        </HeroReveal>
      </div> */}
    </GridShell>
  );
}
