import SignalHeadline from '@/components/experience/SignalHeadline';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { profile } from '@/data/profile';
import ContactEmailCopy from './ContactEmailCopy';

export default function ContactSection() {
  const linkedSocials = profile.socialLinks.filter((link) => link.href);

  return (
    <GridShell id="contact" className="contact-section" gridClassName="contact-section__grid">
      <div className="contact-section__content">
        <Reveal>
          <div className="contact-section__label">
            <SectionLabel index="06">Contact</SectionLabel>
          </div>
          <div className="mt-5">
            <SignalHeadline
              id="contact"
              visibleLines={['Systems should', 'fail predictably.']}
              alternateLines={['Systems should fail right after', 'my shift ends.']}
              className="contact-section__headline"
              radius={230}
            />
          </div>
          <p className="contact-section__sub">
            No inbox forms, no recruiters-only nonsense. If there&apos;s a system worth building, write
            directly.
          </p>
        </Reveal>

        <div className="contact-section__row">
          {profile.email ? <ContactEmailCopy email={profile.email} /> : null}
          <div className="contact-section__socials">
            {linkedSocials.map((link) => (
              <a key={link.label} href={link.href} data-cursor="link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </GridShell>
  );
}
