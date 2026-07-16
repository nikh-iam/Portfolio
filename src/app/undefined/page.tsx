import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/config/site';
import Icon from '@/components/ui/AppIcon';

export default function UndefinedDimensionPage() {
  if (!SITE_CONFIG.enableSecretspace) notFound();

  const signals = [
    ['Archive', 'Invisible systems behind visible products'],
    ['Ecosystems', 'Services, interfaces, data flows, feedback loops'],
    ['Experiments', 'Architecture notes, interaction systems, intelligent tools'],
  ];

  return (
    <main className="undefined-dimension relative min-h-screen overflow-hidden px-4 py-20 text-foreground">
      <div className="undefined-dimension-grid" aria-hidden="true" />
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-10rem)] max-w-4xl flex-col items-center justify-center text-center">
        <span className="mono-label mb-5">Architecture Observatory</span>
        <h1 className="font-display text-5xl font-bold leading-none sm:text-7xl">
          The hidden <span className="text-gradient">grid</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-center text-sm leading-6 text-muted-foreground sm:text-base sm:leading-8">
          This is the quiet layer of the portfolio: a space for architecture notes, system diagrams,
          experimental interfaces, and the engineering philosophy behind complex digital products.
        </p>
        <div className="mt-8 grid w-full gap-3 sm:grid-cols-3">
          {signals.map(([label, text]) => (
            <div className="observatory-card" key={label}>
              <span className="mono-label text-[9px]">{label}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="cta-btn text-sm">
            <Icon name="HomeIcon" size={16} />
            Return Home
          </Link>
          <Link href="/?tab=works" className="cta-btn-outline text-sm">
            <Icon name="CpuChipIcon" size={16} />
            View Systems
          </Link>
        </div>
      </section>
      <p className="fixed bottom-5 left-1/2 z-10 mx-auto w-[min(calc(100%-2rem),28rem)] -translate-x-1/2 text-center text-xs leading-relaxed text-muted-foreground opacity-45">
        Signal space online. Future releases can hold diagrams, architecture notes, and experimental
        system labs here.
      </p>
    </main>
  );
}
