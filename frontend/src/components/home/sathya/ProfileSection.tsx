import Image from 'next/image';
import { Check } from 'lucide-react';
import { Button, Lotus, Reveal, SectionTitle, Star4 } from '@/components/sathya';
import { profileData } from '@/data/profile/tearseprofiledata';

// Perfil de la terapeuta (antes ProfileTeaser), mismos datos con el estilo SATHYA
export default function ProfileSection() {
  const { generalInfo, content, badges } = profileData;

  return (
    <section className="bg-cream-paper relative overflow-hidden py-16 sm:py-24">
      <Lotus variant="line" className="pointer-events-none absolute -bottom-4 -left-14 w-52 text-lavender/60 sm:w-72" />
      <Lotus variant="line" className="pointer-events-none absolute -bottom-4 -right-14 w-52 text-lavender/60 sm:w-72" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle eyebrow={content.tagline} title={content.mainHeading} subtitle={content.subHeading} />

        <Reveal className="mt-12">
          <div className="card-gold grid items-center gap-10 p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-12">
            {/* Foto en arco con marco dorado */}
            <div className="relative mx-auto w-56 sm:w-64">
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border border-gold/60" aria-hidden="true" />
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_0_0_1px_#C9963F,0_18px_36px_-18px_rgba(42,18,64,0.6)]">
                <Image
                  src={generalInfo.imageUrl}
                  alt={generalInfo.name}
                  fill
                  sizes="256px"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <Star4 className="absolute -right-5 top-8 h-5 w-5 text-gold" />
              <Star4 className="absolute -left-4 bottom-10 h-3.5 w-3.5 text-gold" />
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl leading-snug text-ink sm:text-3xl">{generalInfo.name}</h3>
              <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">
                {generalInfo.title} · {generalInfo.credential}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {generalInfo.specialty} con {generalInfo.experience}
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-2.5 md:justify-start">
                {badges.map((badge) => (
                  <li
                    key={badge.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory px-3.5 py-1.5 text-[0.95rem] text-ink"
                  >
                    <Check className="h-4 w-4 text-amethyst" aria-hidden="true" />
                    {badge.text}
                  </li>
                ))}
              </ul>

              <Button href="/sobre-mi" arrow className="mt-8">
                {content.ctaText.trim()}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
