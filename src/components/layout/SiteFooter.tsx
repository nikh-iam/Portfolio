import Link from 'next/link';
import { profile } from '@/data/profile';

const marqueeItems = Array.from({ length: 8 }, (_, index) => index);

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__marquee" aria-hidden="true">
        <div className="site-footer__track">
          {marqueeItems.map((item) => (
            <span key={item}>{profile.name} &mdash;</span>
          ))}
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>
          &copy; {year}. Desgined and Developed by <b>{profile.name}</b>.
        </span>
        <Link href="/#hero" data-cursor="link">
          Back to top &uarr;
        </Link>
      </div>
    </footer>
  );
}
