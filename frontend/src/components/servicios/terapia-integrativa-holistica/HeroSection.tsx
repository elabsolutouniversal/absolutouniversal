import { Button, PageHero } from '@/components/sathya';

export default function HeroSection() {
  return (
    <PageHero eyebrow="Método SATHYA" title="Sanación Transpersonal, Holística y Akasha">
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          href="https://wa.me/51962305362?text=Hola%20.%C2%BFQuisiera%20agendar%20una%20sesion%20de%20Sanaci%C3%B3n%20Integrativa%20Hol%C3%ADstica%3F"
          external
          calendar
          arrow
          size="lg"
          aria-label="Agenda tu sesión por WhatsApp (se abre en una pestaña nueva)"
        >
          Agenda tu sesion
        </Button>
        <Button href="#que-consiste" variant="outline" arrow>
          Conocer más
        </Button>
      </div>
    </PageHero>
  );
}
