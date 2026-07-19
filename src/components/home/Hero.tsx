import Image from 'next/image';
import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import { profile } from '@/data/profile';
import HeroReveal from './HeroReveal';

export default function Hero() {
  return (
    <GridShell
      id="hero"
      className="hero-section border-t-0"
      gridClassName="items-start gap-y-6 md:gap-y-7"
    >
      <div className="col-span-4 md:col-span-5 lg:col-span-6">
        <HeroReveal>
          <h1 className="hero-name">
            <span className="hero-name-primary block">Nikhil</span>
            <span className="hero-name-secondary block">A Mathew</span>
          </h1>
        </HeroReveal>
      </div>

      <div className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-9 lg:row-span-3 lg:pt-10">
        <HeroReveal delay={0.08}>
          <figure className="relative aspect-[4/5] max-h-[28rem] overflow-hidden bg-surface md:aspect-[5/6] lg:aspect-[4/5]">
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

      <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-2">
        <HeroReveal delay={0.12}>
          <SignalHeadline
            id="hero"
            as="p"
            visibleLines={['Engineering', 'secure systems', 'for the', 'real world.']}
            alternateLines={['Engineering', 'secure systems', 'because hackers', 'never sleep.']}
            className="hero-statement"
            radius={220}
          />
        </HeroReveal>
      </div>

      {/* <div className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-7">
        <HeroReveal delay={0.18}>
          <p className="body-large max-w-[42ch] text-muted">
            Software engineer building secure backend platforms, medical-imaging workflows, cloud
            infrastructure and applied computer-vision systems.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a className="metadata text-foreground hover:text-signal" href="#work">
              View selected work -&gt;
            </a>
            <a className="metadata text-muted hover:text-foreground" href="/archive">
              Explore archive
            </a>
          </div>
        </HeroReveal>
      </div> */}
    </GridShell>
  );
}
