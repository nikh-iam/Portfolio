import Image from 'next/image';
import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import { availability, profile } from '@/data/profile';
import HeroReveal from './HeroReveal';

export default function Hero() {
  return (
    <GridShell
      id="hero"
      className="hero-section border-t-0 pb-12 pt-8 md:pt-10"
      gridClassName="items-start gap-y-7 md:gap-y-8"
    >
      <div className="metadata-row col-span-4 !pt-0 md:col-span-8 lg:col-span-12">
        <p className="metadata col-span-4 text-muted md:col-span-3">{profile.role}</p>
        <p className="metadata col-span-4 text-muted md:col-span-2">{profile.location}</p>
        {availability.isOpenToWork ? (
          <p className="metadata col-span-4 inline-flex items-center gap-2 text-signal md:col-span-3 lg:col-start-10">
            <span className="inline-block size-1.5 bg-signal" aria-hidden="true" />
            {availability.message}
          </p>
        ) : null}
      </div>

      <div className="col-span-4 md:col-span-5 lg:col-span-6">
        <HeroReveal>
          <h1 className="hero-name">
            <span className="hero-name-primary block">Nikhil</span>
            <span className="hero-name-secondary block">A Mathew</span>
          </h1>
        </HeroReveal>
      </div>

      <div className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:pt-14">
        <HeroReveal delay={0.08}>
          <figure className="relative aspect-[4/5] max-h-[30rem] overflow-hidden bg-surface md:aspect-[5/6] lg:aspect-[4/5]">
            {profile.avatar ? (
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1199px) 40vw, 24vw"
                className="object-cover object-[52%_22%] grayscale"
              />
            ) : null}
            <div className="absolute left-0 top-0 h-px w-16 bg-signal" aria-hidden="true" />
          </figure>
        </HeroReveal>
      </div>

      <div className="col-span-4 mt-3 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-3 lg:mt-2">
        <HeroReveal delay={0.12}>
          <SignalHeadline
            id="hero"
            as="p"
            visibleLines={['Engineering', 'secure systems', 'for the', 'real world.']}
            alternateLines={['Designed for', 'when systems', 'leave the', 'happy path.']}
            className="hero-statement"
            radius={220}
          />
        </HeroReveal>
      </div>

      <div className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-8">
        <HeroReveal delay={0.18}>
          <p className="body max-w-[44ch] text-muted">{profile.bio}</p>
          <a className="metadata mt-6 inline-block text-foreground hover:text-signal" href="#work">
            View selected work -&gt;
          </a>
        </HeroReveal>
      </div>
    </GridShell>
  );
}
