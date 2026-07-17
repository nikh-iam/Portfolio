import { profile } from '@/data/profile';
import MotionModeControl from '@/components/experience/MotionModeControl';

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="page-container section-boundary py-10">
      <div className="grid-container gap-y-8">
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
              data-cursor="OPEN"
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
                data-cursor="OPEN"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-4 md:col-span-2 md:col-start-7">
          <p className="metadata text-muted">Built with Next.js</p>
          <p className="metadata mt-2 text-muted">Designed on a grid</p>
          <div className="mt-6">
            <MotionModeControl />
          </div>
        </div>

        <p className="metadata col-span-4 text-muted md:col-span-2 md:col-start-11 md:text-right">
          {year}
        </p>
      </div>
    </footer>
  );
}
