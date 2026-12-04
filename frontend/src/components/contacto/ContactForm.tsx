'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import { Send } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { serviciosContacto } from '@/data/contacto';
import { buildContactoWhatsAppUrl, type ContactoDatos } from './whatsappMessage';
import { Button } from '@/components/sathya';

type Campo = keyof ContactoDatos;
type Errores = Partial<Record<Campo, string>>;

const MAX_MENSAJE = 600;
const VACIO: ContactoDatos = { nombre: '', pais: '', servicio: '', mensaje: '' };
const ORDEN: Campo[] = ['nombre', 'pais', 'servicio', 'mensaje'];

function validar(d: ContactoDatos): Errores {
  const e: Errores = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre (mínimo 2 letras).';
  if (!d.pais.trim()) e.pais = 'Indica desde qué país nos escribes.';
  if (!d.servicio) e.servicio = 'Elige el servicio que te interesa.';
  if (d.mensaje.length > MAX_MENSAJE) e.mensaje = `El mensaje puede tener hasta ${MAX_MENSAJE} caracteres.`;
  return e;
}

const labelClass = 'mb-1.5 block font-semibold text-ink';

function FieldError({ campo, mensaje }: { campo: Campo; mensaje?: string }) {
  if (!mensaje) return null;
  return (
    <p id={`contacto-${campo}-error`} className="mt-1.5 text-sm font-semibold text-[#8B2E3B]">
      {mensaje}
    </p>
  );
}

/** Formulario de contacto: no guarda datos, solo abre WhatsApp con un mensaje prellenado. */
export default function ContactForm() {
  const [datos, setDatos] = useState<ContactoDatos>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [intentado, setIntentado] = useState(false);
  const [enlace, setEnlace] = useState<string | null>(null);
  const refs = useRef<Partial<Record<Campo, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>>({});

  const actualizar = (campo: Campo, valor: string) => {
    const nuevos = { ...datos, [campo]: valor };
    setDatos(nuevos);
    setEnlace(null);
    // Tras el primer intento de envío, la validación acompaña lo que se escribe
    if (intentado) setErrores(validar(nuevos));
  };

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIntentado(true);
    const encontrados = validar(datos);
    setErrores(encontrados);

    const primero = ORDEN.find((c) => encontrados[c]);
    if (primero) {
      refs.current[primero]?.focus();
      setEnlace(null);
      return;
    }

    const url = buildContactoWhatsAppUrl(datos);
    setEnlace(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const campoProps = (campo: Campo) => ({
    id: `contacto-${campo}`,
    name: campo,
    value: datos[campo],
    'aria-invalid': errores[campo] ? true : undefined,
    'aria-describedby': errores[campo] ? `contacto-${campo}-error` : undefined,
    className: clsx('input-sathya', errores[campo] && '!border-[#8B2E3B]'),
  });

  const totalErrores = Object.keys(errores).length;

  return (
    <form noValidate onSubmit={enviar} className="space-y-5" aria-describedby="contacto-ayuda">
      <p id="contacto-ayuda" className="text-ink-soft">
        Completa tus datos y te llevaremos a WhatsApp con tu mensaje listo para enviar. No guardamos tu información.
      </p>

      {intentado && totalErrores > 0 && (
        <div role="alert" className="rounded-xl border border-[#8B2E3B]/40 bg-[#8B2E3B]/5 px-4 py-3 text-[#8B2E3B]">
          Revisa {totalErrores === 1 ? 'el campo marcado' : `los ${totalErrores} campos marcados`} para continuar.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contacto-nombre" className={labelClass}>
            Nombre <span aria-hidden="true">*</span>
          </label>
          <input
            {...campoProps('nombre')}
            ref={(el) => {
              refs.current.nombre = el;
            }}
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            placeholder="¿Cómo te llamas?"
            onChange={(e) => actualizar('nombre', e.target.value)}
          />
          <FieldError campo="nombre" mensaje={errores.nombre} />
        </div>

        <div>
          <label htmlFor="contacto-pais" className={labelClass}>
            País <span aria-hidden="true">*</span>
          </label>
          <input
            {...campoProps('pais')}
            ref={(el) => {
              refs.current.pais = el;
            }}
            type="text"
            autoComplete="country-name"
            required
            maxLength={60}
            placeholder="Ej.: Perú"
            onChange={(e) => actualizar('pais', e.target.value)}
          />
          <FieldError campo="pais" mensaje={errores.pais} />
        </div>
      </div>

      <div>
        <label htmlFor="contacto-servicio" className={labelClass}>
          Servicio de interés <span aria-hidden="true">*</span>
        </label>
        <select
          {...campoProps('servicio')}
          ref={(el) => {
            refs.current.servicio = el;
          }}
          required
          onChange={(e) => actualizar('servicio', e.target.value)}
        >
          <option value="">Selecciona un servicio</option>
          {serviciosContacto.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <FieldError campo="servicio" mensaje={errores.servicio} />
      </div>

      <div>
        <label htmlFor="contacto-mensaje" className={labelClass}>
          Mensaje <span className="font-normal text-ink-soft">(opcional)</span>
        </label>
        <textarea
          {...campoProps('mensaje')}
          ref={(el) => {
            refs.current.mensaje = el;
          }}
          rows={5}
          maxLength={MAX_MENSAJE}
          placeholder="Cuéntame brevemente qué te gustaría trabajar"
          onChange={(e) => actualizar('mensaje', e.target.value)}
        />
        <div className="mt-1 flex justify-between gap-3">
          <FieldError campo="mensaje" mensaje={errores.mensaje} />
          <p className="ml-auto text-sm text-ink-soft" aria-live="polite">
            {datos.mensaje.length}/{MAX_MENSAJE}
          </p>
        </div>
      </div>

      <p className="text-sm text-ink-soft">
        <span aria-hidden="true">*</span> Campos obligatorios
      </p>

      <Button type="submit" size="lg" className="w-full sm:w-auto" icon={<Send className="h-5 w-5" aria-hidden="true" />}>
        Enviar por WhatsApp
      </Button>

      <div aria-live="polite">
        {enlace && (
          <p className="flex flex-wrap items-center gap-2 rounded-xl border border-gold/50 bg-cream px-4 py-3 text-ink">
            <WhatsAppIcon className="h-5 w-5 text-amethyst" />
            Abrimos WhatsApp en una pestaña nueva. ¿No se abrió?
            <a href={enlace} target="_blank" rel="noopener noreferrer" className="font-semibold text-amethyst underline underline-offset-4">
              Ábrelo aquí
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
