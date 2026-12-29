import { useEffect, useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import type {
  InquiryProjectTypeKey,
  Lang,
  ProjectItem,
} from '../data/projects';
import { SITE_COPY } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
  onRequestSimilar: (projectTypeKey: InquiryProjectTypeKey) => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);
  const copy = SITE_COPY[lang].modal;
  const isRtl = lang === 'ar';

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const title = isRtl ? project.title : project.titleEn;
  const category = isRtl ? project.category : project.categoryEn;
  const sectorLabel = isRtl ? project.sectorLabel : project.sectorLabelEn;
  const description = isRtl
    ? project.shortDescription
    : project.shortDescriptionEn;
  const problem = isRtl ? project.problem : project.problemEn;
  const solution = isRtl ? project.solution : project.solutionEn;
  const outcome = isRtl ? project.outcome : project.outcomeEn;
  const features = isRtl ? project.features : project.featuresEn;
  const highlights = isRtl ? project.highlights : project.highlightsEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={copy.closeBackdropAria}
        onClick={onClose}
        className="absolute inset-0 bg-[#04070D]/80 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1120]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-blue-400">
              {category} · {sectorLabel} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-lg font-bold text-white sm:text-xl"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {!imageError && (
            <div className="mb-5 aspect-[16/10] max-h-72 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
              <img
                src={project.image}
                alt={title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {description}
          </p>

          {/* Problem & Solution */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="font-display text-sm font-bold text-white">
                {copy.challengeTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {problem}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="font-display text-sm font-bold text-white">
                {copy.solutionTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {solution}
              </p>
            </div>
          </div>

          {/* Outcome */}
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <h3 className="font-display text-sm font-bold text-emerald-400">
              {copy.outcomeTitle}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {outcome}
            </p>
          </div>

          {/* Features & Highlights */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                {copy.featuresTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {features.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">
                {copy.highlightsTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-950/70 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-400 whitespace-nowrap"
            >
              <span>{copy.livePreview}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onRequestSimilar(project.inquiryTypeKey)}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{copy.requestSimilar}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-900 hover:text-white"
          >
            {copy.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
