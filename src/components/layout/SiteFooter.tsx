import SignalHeadline from '@/components/experience/SignalHeadline';
import { profile } from '@/data/profile';

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="page-container py-8">
      <div className="grid-container gap-y-6">
        <div className="col-span-4 md:col-span-3">
          <p className="metadata text-foreground">{profile.name}</p>
          <p className="metadata mt-2 text-muted">{profile.role}</p>
          <p className="metadata mt-2 text-muted">{profile.location}</p>
        </div>

        <div className="col-span-4 md:col-span-3">
          <p className="metadata text-muted">Contact</p>
          {profile.email ? (
            <a
              className="body mt-3 block text-foreground"
              href={`mailto:${profile.email}`}
              data-cursor="link"
            >
              {profile.email}
            </a>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-4">
            {profile.socialLinks.map((link) => (
              <a
                key={link.href}
                className="metadata text-foreground"
                href={link.href}
                data-cursor="link"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-4 md:col-span-3 md:col-start-7">
          <SignalHeadline
            id="footer-design"
            as="p"
            visibleLines={['Designed on', 'a fluid-grid.']}
            alternateLines={['Designed on', 'quick style-sheet', 'hacks.']}
            className="footer-signal metadata text-muted"
            radius={150}
          />
        </div>

        <p className="metadata col-span-4 text-muted md:col-span-2 md:col-start-11 md:text-right">
          {year}
        </p>
      </div>
    </footer>
  );
}
