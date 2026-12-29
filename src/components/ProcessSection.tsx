import { PROCESS_STEPS, type Lang } from '../data/projects';
import { SITE_COPY } from '../data/translations';

interface ProcessSectionProps {
  lang: Lang;
}

export function ProcessSection({ lang }: ProcessSectionProps) {
  const copy = SITE_COPY[lang].process;
  const isRtl = lang === 'ar';

  return (
    <section
      id="process"
      className="border-b border-slate-800/80 bg-[#090D16] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-400 sm:text-sm">
            {copy.kicker}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {copy.subheading}
          </p>
        </div>

        <ol className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop connecting hairline behind step markers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-[2.6rem] hidden h-px bg-slate-800 lg:block"
          />

          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/40 bg-[#090D16] font-display text-sm font-bold text-blue-400 tabular-nums">
                {step.number}
              </div>

              <h3 className="mt-5 font-display text-base font-bold leading-snug text-white sm:text-lg">
                {isRtl ? step.title : step.titleEn}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {isRtl ? step.description : step.descriptionEn}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
