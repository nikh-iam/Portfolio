import HeadlineMask from '@/components/experience/HeadlineMask';
import GridShell from '@/components/layout/GridShell';
import Reveal from '@/components/motion/Reveal';
import SectionLabel from '@/components/ui/SectionLabel';
import { profile } from '@/data/profile';
import ContactForm from '@/app/contact/components/ContactForm';

export default function ContactSection() {
  const linkedSocials = profile.socialLinks.filter((link) => link.href);

  return (
    <GridShell id="contact" gridClassName="gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-6">
        <Reveal>
          <SectionLabel index="07">Contact</SectionLabel>
          <div className="mt-6">
            <HeadlineMask
              id="contact"
              visible={"Let's build\na system\nthat lasts."}
              alternate={'Or at least\none with\nuseful logs.'}
              className="display-lg"
              cursorRadius={210}
            />
          </div>
          <div className="mt-8 space-y-3">
            {profile.email ? (
              <a
                className="body-large block text-foreground"
                href={`mailto:${profile.email}`}
                data-cursor="OPEN"
              >
                {profile.email}
              </a>
            ) : null}
            <p className="metadata text-muted">
              {profile.availability} / {profile.location}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {linkedSocials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="metadata border border-line px-3 py-2 text-foreground hover:border-signal hover:text-signal"
                data-cursor="OPEN"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
        <Reveal delay={0.1}>
          <div className="border-t border-line pt-5">
            <p className="metadata mb-6 text-muted">Direct message</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </GridShell>
  );
}
