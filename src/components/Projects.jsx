import React, { useState } from 'react';
import ImageModal from './ImageModal';
import { motion } from 'framer-motion';
import { Reveal } from './Reveal';
import { ExternalLink } from 'lucide-react';
import PageHeader from './PageHeader.jsx';
import StackTag from './StackTag';
import { categories } from '../data/projects.js';
import { stacksByLabel } from '../data/skills.jsx';

// "C · Raylib · CMake" -> three small tags.
// A tag naming a stack from the Skills page (e.g. "MERN") becomes a StackTag that reveals that stack on hover.
function TechTags({ tech }) {
  return tech.split(' · ').map((t) => stacksByLabel[t] ? (
    <StackTag key={t} stack={stacksByLabel[t]} />
  ) : (
    <span
      key={t}
      className="text-xs px-2 py-0.5 rounded-none bg-stone-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-stone-200 dark:border-zinc-700"
    >
      {t}
    </span>
  ));
}

function ProjectCard({ p, i, onOpenImage }) {
  if (p.img) {
    return (
      <motion.article
        className="bg-white dark:bg-zinc-900 card-retro-amber flex flex-col
          hover:border-amber-400 dark:hover:border-amber-500 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_theme(colors.amber.500)] transition-all duration-200"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.05 }}
        viewport={{ once: true, amount: 0.1 }}
      >
        <button
          type="button"
          onClick={() => onOpenImage(p.img, p.title)}
          className="w-full overflow-hidden bg-stone-100 dark:bg-zinc-800 group flex-shrink-0"
          aria-label={`Ampliar imagen de ${p.title}`}
        >
          <img
            src={p.img}
            alt={p.title}
            loading="lazy"
            className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105 cursor-zoom-in"
          />
        </button>

        <div className="p-5 flex flex-col flex-1 texture-grid">
          <div className="flex-1">
            <h3 className="font-bold text-zinc-900 dark:text-stone-50 leading-tight">{p.title}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <TechTags tech={p.tech} />
            </div>
          </div>

          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
          >
            {p.cta} <ExternalLink size={14} />
          </a>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.a
      href={p.href}
      target="_blank"
      rel="noreferrer"
      className="group bg-white dark:bg-zinc-900 card-retro-amber p-5 flex flex-col justify-between
        hover:border-amber-400 dark:hover:border-amber-500 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_theme(colors.amber.500)] transition-all duration-200"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.05 }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold text-zinc-900 dark:text-stone-50 leading-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {p.title}
          </h3>
          <ExternalLink size={14} className="shrink-0 mt-1 text-zinc-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors" />
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5 leading-relaxed">{p.desc}</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <TechTags tech={p.tech} />
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalSrc, setModalSrc] = useState('');
  const [modalAlt, setModalAlt] = useState('');

  const abrirModal = (src, alt) => {
    setModalSrc(src);
    setModalAlt(alt || 'Imagen de proyecto');
    setIsOpen(true);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Page header */}
      <PageHeader number="04" title="Proyectos" accent="text-amber-600 dark:text-amber-400" className="mb-10" />

      {categories.map((cat, ci) => (
        <Reveal key={cat.name}>
          <div className={ci === 0 ? '' : 'mt-14'}>
            <h2 className="eyebrow-bracket text-sm font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-4">
              {cat.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
              {cat.projects.map((p, i) => (
                <ProjectCard key={p.title} p={p} i={i} onOpenImage={abrirModal} />
              ))}
            </div>
          </div>
        </Reveal>
      ))}

      <ImageModal
        src={modalSrc}
        alt={modalAlt}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
