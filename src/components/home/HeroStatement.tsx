import SignalHeadline from '@/components/experience/SignalHeadline';

const visibleLines = ['ENGINEERING', 'SECURE SYSTEMS', 'FOR THE', 'REAL WORLD.'];
const alternateLines = ['ENGINEERING', 'SECURE SYSTEMS', 'BECAUSE HACKERS', 'NEVER SLEEP.'];

export default function HeroStatement() {
  return (
    <SignalHeadline
      id="hero"
      as="p"
      visibleLines={visibleLines}
      alternateLines={alternateLines}
      className="hero-scene__statement"
      radius={220}
    />
  );
}
