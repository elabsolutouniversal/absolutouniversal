import { Infinity as InfinityIcon, ShieldCheck } from 'lucide-react';
import { LotusIcon, PersonHeartIcon, TrustItem } from '@/components/sathya';

// Ícono loto en lila; el resto en dorado
import { trustItems } from '@/data/home/homeSathya';

const ICONS = {
  lotus: <LotusIcon className="text-[#E3C6EC]" />,
  person: <PersonHeartIcon />,
  infinity: <InfinityIcon strokeWidth={1.6} />,
  shield: <ShieldCheck strokeWidth={1.6} />,
};

export default function TrustBar() {
  return (
    // Franja marfil claro a todo el ancho, con líneas doradas finas arriba y abajo; 4 ítems (2×2 en móvil)
    <section aria-label="Nuestro compromiso contigo" className="trust-strip">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-7 px-4 py-8 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-gold/45 lg:px-6 lg:py-7">
        {trustItems.map((item) => (
          <li key={item.title} className="lg:px-6">
            <TrustItem icon={ICONS[item.icon]} title={item.title} detail={item.detail} />
          </li>
        ))}
      </ul>
    </section>
  );
}
