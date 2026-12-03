import { Infinity as InfinityIcon, ShieldCheck } from 'lucide-react';
import { LotusIcon, PersonHeartIcon, TrustItem } from '@/components/sathya';
import { trustItems } from '@/data/home/homeSathya';

const ICONS = {
  lotus: <LotusIcon />,
  person: <PersonHeartIcon />,
  infinity: <InfinityIcon strokeWidth={1.6} />,
  shield: <ShieldCheck strokeWidth={1.6} />,
};

export default function TrustBar() {
  return (
    <section aria-label="Nuestro compromiso contigo" className="border-y border-gold/35 bg-ivory">
      <ul className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gold/35 lg:px-6">
        {trustItems.map((item) => (
          <li key={item.title} className="lg:px-6">
            <TrustItem icon={ICONS[item.icon]} title={item.title} detail={item.detail} />
          </li>
        ))}
      </ul>
    </section>
  );
}
