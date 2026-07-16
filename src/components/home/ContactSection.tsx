import GridShell from '@/components/layout/GridShell';
import SectionLabel from '@/components/ui/SectionLabel';
import { profile } from '@/data/profile';
import ContactForm from '@/app/contact/components/ContactForm';

export default function ContactSection() {
  return (
    <GridShell id="contact">
      <div className="col-span-4 md:col-span-8 lg:col-span-6">
        <SectionLabel index="08">Contact</SectionLabel>
        <h2 className="display-lg mt-6">Let&apos;s build a system that lasts.</h2>
        {profile.email ? (
          <a className="body-large mt-8 block text-foreground" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        ) : null}
      </div>
      <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
        <ContactForm />
      </div>
    </GridShell>
  );
}
