import Image from 'next/image';
import { profile } from '@/data/profile';

export default function HeroPortrait() {
  return (
    <figure className="hero-scene__portrait" data-hero-portrait>
      <div className="hero-scene__portrait-frame">
        {profile.avatar ? (
          <Image
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 767px) 100vw, (max-width: 1099px) 46vw, 48vw"
            className="hero-scene__portrait-image"
          />
        ) : null}
        <span className="hero-scene__registration" aria-hidden="true" />
      </div>
      <figcaption className="hero-scene__caption metadata">PORTRAIT / MONOCHROME SIGNAL</figcaption>
    </figure>
  );
}
