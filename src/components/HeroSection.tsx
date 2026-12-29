import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowDownRight,
  CheckCircle2,
  Code2,
} from 'lucide-react';
import { OWNER_INFO, type Lang } from '../data/projects';
import { SITE_COPY } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const copy = SITE_COPY[lang].hero;
  const isRtl = lang === 'ar';
  const DownArrow = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="relative border-b border-slate-800/80 bg-[#090D16] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Subtle atmospheric top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.12),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.availability}</span>
            </p>

            <h1 className="font-display text-3xl leading-[1.3] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.28]">
              {copy.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-[1.85] text-slate-300 sm:text-lg">
              {copy.subBeforeName}{' '}
              <strong className="font-bold text-white">
                {isRtl ? OWNER_INFO.shortName : OWNER_INFO.shortNameEn}
              </strong>{' '}
              {copy.subAfterName}
            </p>

            <p className="mt-3 text-sm font-medium text-slate-400">
              {copy.metaLine}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] sm:w-auto"
              >
                <span>{copy.primaryCta}</span>
                <DownArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={OWNER_INFO.plainWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-6 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-emerald-400/60 hover:bg-slate-900 hover:text-emerald-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Portrait Media Column */}
          <div className="flex items-stretch justify-center lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 sm:aspect-[4/4.2] lg:aspect-auto lg:h-full lg:max-h-[460px] lg:max-w-none">
              {!imageError ? (
                <img
                  src={OWNER_INFO.heroImage}
                  alt={copy.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0C1426] to-slate-950 p-8 text-center">
                  <Code2 className="h-10 w-10 text-blue-400" aria-hidden="true" />
                  <p className="font-display text-lg font-bold text-white">
                    {OWNER_INFO.displayName}
                  </p>
                  <p className="text-sm text-slate-400">
                    {isRtl ? OWNER_INFO.brandMark : OWNER_INFO.brandMarkEn}
                  </p>
                </div>
              )}

              {/* Subtle bottom scrim for depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#090D16]/75 via-[#090D16]/20 to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Metrics Row Below Split */}
        <div
          className={`mt-10 grid grid-cols-1 divide-y divide-slate-800/80 rounded-2xl border border-slate-800 bg-slate-900/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-14 ${
            isRtl ? 'sm:divide-x-reverse' : ''
          }`}
        >
          {copy.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center px-6 py-5 sm:py-6"
            >
              <span
                dir="ltr"
                className="w-fit font-display text-xl font-bold tracking-tight text-blue-400 tabular-nums sm:text-2xl"
              >
                {stat.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-white">
                {stat.label}
              </span>
              <span className="mt-0.5 text-xs text-slate-400">{stat.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
