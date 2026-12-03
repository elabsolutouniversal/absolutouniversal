import React from 'react';
import { User, Lock, Eye, LogIn } from 'lucide-react';
import { Divider, GoldParticles, IconBadge } from '@/components/sathya';

const labelClass = 'flex items-center text-sm font-semibold text-ink';
const iconInField = 'absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-amethyst';

export default function IntranetLogin() {
  return (
    <div className="bg-cosmic relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden p-4 py-16">
      <GoldParticles />
      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <IconBadge size="lg" className="mb-4">
            <User />
          </IconBadge>
          <h1 className="text-gold-gradient font-display text-4xl">Intranet</h1>
          <Divider className="mt-3" />
          <p className="mt-3 font-accent text-xl italic text-lavender-soft">Acceso exclusivo para profesionales</p>
        </div>

        {/* Login Form */}
        <div className="card-gold p-7 sm:p-8">
          {/* POST para que usuario y contraseña no queden en la URL */}
          <form method="post" className="space-y-6">
            {/* Username Field */}
            <div className="space-y-2">
              <label htmlFor="username" className={labelClass}>
                <User className="mr-2 h-4 w-4 text-amethyst" aria-hidden="true" />
                Usuario
              </label>
              <div className="relative">
                <input type="text" id="username" name="username" placeholder="Ingresa tu usuario" className="input-sathya !pl-12" />
                <User className={iconInField} aria-hidden="true" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className={labelClass}>
                <Lock className="mr-2 h-4 w-4 text-amethyst" aria-hidden="true" />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Ingresa tu contraseña"
                  className="input-sathya !pl-12 !pr-12"
                />
                <Lock className={iconInField} aria-hidden="true" />
                <button
                  type="button"
                  aria-label="Mostrar contraseña"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft transition-colors hover:text-ink"
                >
                  <Eye className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded border-gold accent-[#5B2A86]" />
                <span className="ml-2 text-ink-soft">Recordarme</span>
              </label>
              <button type="button" className="font-semibold text-amethyst underline decoration-gold/50 underline-offset-4 transition-colors hover:text-ink">
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {/* Login Button */}
            <button type="submit" className="btn-sathya w-full">
              <LogIn className="h-5 w-5" aria-hidden="true" />
              Iniciar Sesión
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gold/30" />
            <span className="px-4 text-ink-soft">o</span>
            <div className="flex-1 border-t border-gold/30" />
          </div>

          {/* Alternative Login */}
          <div className="space-y-3">
            <button className="flex w-full items-center justify-center gap-3 rounded-full border border-gold/60 px-4 py-3 font-semibold text-ink transition-colors hover:bg-gold/10">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amethyst text-xs font-bold text-cream">G</span>
              Continuar con Google
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-center text-cream/70">Sistema en desarrollo</p>
      </div>
    </div>
  );
}
