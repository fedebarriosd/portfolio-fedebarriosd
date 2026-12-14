import React from 'react';
import { Reveal } from './Reveal';
import PageHeader from './PageHeader.jsx';
import { EMAIL, socials } from '../data/socials.js';

const FIELD_CLASS = `rounded-none border-2 border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5
  text-zinc-900 dark:text-stone-50 placeholder:text-zinc-400 ring-accent transition-colors
  hover:border-stone-300 dark:hover:border-zinc-600 focus:border-orange-400`;

// A labelled <input> (default) or <textarea> (as="textarea"); all fields are required.
function FormField({ label, name, as = 'input', type = 'text', placeholder }) {
  const field =
    as === 'textarea' ? (
      <textarea name={name} rows={5} required placeholder={placeholder} className={`${FIELD_CLASS} resize-none`} />
    ) : (
      <input type={type} name={name} required placeholder={placeholder} className={FIELD_CLASS} />
    );

  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-200">
      {label}
      {field}
    </label>
  );
}

export default function Contact() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Page header */}
      <PageHeader number="05" title="Hablemos" accent="text-orange-500" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: info */}
        <Reveal delay={0.05}>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md">
            Si tenés un proyecto en mente, una propuesta laboral o simplemente querés saludar, escribime.
            Respondo rápido.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 block text-xl font-bold text-zinc-900 dark:text-stone-50 hover:text-orange-500 dark:hover:text-orange-400 transition-colors break-all"
          >
            {EMAIL}
          </a>

          <div className="mt-8">
            <p className="eyebrow-bracket text-sm font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-4">
              También en
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-none border-2 border-stone-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400
                             hover:border-orange-400 hover:text-orange-500 transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <form
            action="https://formspree.io/f/mdkerabp"
            method="POST"
            className="flex flex-col gap-4"
          >
            <input
              type="hidden"
              name="_redirect"
              value={`${window.location.origin}/gracias`}
            />

            <FormField label="Tu nombre" name="name" placeholder="Federico Barrios" />
            <FormField label="Tu correo" name="email" type="email" placeholder="tu@email.com" />
            <FormField label="Mensaje" name="message" as="textarea" placeholder="Hola Fede, quería consultarte sobre..." />

            <button type="submit" className="btn-primary justify-center mt-1">
              Enviar
            </button>
          </form>
        </Reveal>
      </div>
    </div>
  );
}
