import { Button, GoldParticles, Reveal, Section } from '@/components/sathya';

/** Bloque final de reserva del Método SATHYA (va al final de la página, después de los precios). */
export default function CierreReserva() {
  return (
    <Section tone="ivory" width="lg" lotus={false}>
      <Reveal>
        <div className="card-gold-dark relative overflow-hidden px-6 py-10 text-center sm:px-10">
          <GoldParticles />
          <div className="relative">
            <h3 className="text-gold-gradient font-display text-2xl sm:text-3xl">
              ¿Listo para Iniciar el camino hacia tu máximo bienestar?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl font-accent text-xl italic leading-relaxed text-lavender-soft">
              Inicia tu camino hacia el bienestar integral y descubre el poder de la sanación energética
            </p>
            <Button
              href="https://wa.me/51962305362?text=Hola%20Dahiana,%20quisiera%20agendar%20una%20sesión"
              calendar
              arrow
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Reservar mi Tratamiento
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
