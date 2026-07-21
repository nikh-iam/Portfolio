import HeroEntrance from './HeroEntrance';
import HeroPortrait from './HeroPortrait';
import HeroStatement from './HeroStatement';

export default function HeroScene() {
  return (
    <section id="hero" className="hero-scene page-container" aria-labelledby="hero-title">
      <HeroEntrance>
        <div className="hero-scene__grid">
          <div className="hero-scene__identity">
            <p className="hero-scene__role metadata">SOFTWARE ENGINEER</p>
            <h1 id="hero-title" className="hero-scene__name" aria-label="Nikhil A Mathew">
              <span className="hero-scene__name-mask" aria-hidden="true">
                <span className="hero-scene__name-line hero-scene__name-primary">NIKHIL</span>
              </span>
              <span className="hero-scene__name-mask" aria-hidden="true">
                <span className="hero-scene__name-line hero-scene__name-secondary">A MATHEW</span>
              </span>
            </h1>
          </div>

          <HeroPortrait />

          <div className="hero-scene__statement-wrap">
            <HeroStatement />
          </div>

          <div className="hero-scene__summary">
            {/* <p>
              Backend platforms, healthcare workflows, cloud infrastructure and applied computer
              vision.
            </p> */}
            <div className="hero-scene__actions">
              <a href="#work" data-cursor="link">
                VIEW SELECTED SYSTEMS
              </a>
              <a href="#profile" data-cursor="link">
                EXPLORE PRACTICE
              </a>
            </div>
          </div>
        </div>
      </HeroEntrance>
    </section>
  );
}
