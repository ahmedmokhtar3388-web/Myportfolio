import { OWNER_INFO, type Lang } from '../data/projects';
import { SITE_COPY } from '../data/translations';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  lang: Lang;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const copy = SITE_COPY[lang].floatingWhatsApp;
  const isRtl = lang === 'ar';

  return (
    <a
      href={OWNER_INFO.plainWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.aria}
      className={`fixed bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-black/40 transition-transform duration-150 hover:scale-105 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] sm:h-13 sm:w-auto sm:gap-2 sm:px-4 ${
        isRtl ? 'left-5' : 'right-5'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden text-sm font-bold whitespace-nowrap sm:inline">
        {copy.label}
      </span>
    </a>
  );
}
