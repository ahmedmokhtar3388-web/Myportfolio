import { Bot, CalendarCheck, Globe, Zap } from 'lucide-react';
import { SERVICES_DATA, type Lang, type ServiceItem } from '../data/projects';
import { SITE_COPY } from '../data/translations';

interface ServicesSectionProps {
  lang: Lang;
}

function renderServiceIcon(iconKey: ServiceItem['iconKey']) {
  switch (iconKey) {
    case 'globe':
      return <Globe className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'bot':
      return <Bot className="h-5 w-5 text-emerald-400" aria-hidden="true" />;
    case 'calendar':
      return <CalendarCheck className="h-5 w-5 text-blue-400" aria-hidden="true" />;
    case 'zap':
      return <Zap className="h-5 w-5 text-emerald-400" aria-hidden="true" />;
  }
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const copy = SITE_COPY[lang].services;
  const isRtl = lang === 'ar';

  return (
    <section
      id="services"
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

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.number}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-colors duration-200 hover:border-slate-700"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-950">
                  {renderServiceIcon(service.iconKey)}
                </div>
                <span className="font-display text-sm font-semibold text-slate-500 tabular-nums">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-white">
                {isRtl ? service.title : service.titleEn}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                {isRtl ? service.description : service.descriptionEn}
              </p>

              <p className="mt-5 border-t border-slate-800/80 pt-3.5 text-xs font-medium text-slate-400">
                {isRtl ? service.deliverable : service.deliverableEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
