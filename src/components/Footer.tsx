import { OWNER_INFO, type Lang } from '../data/projects';
import { SITE_COPY } from '../data/translations';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const copy = SITE_COPY[lang];
  const isRtl = lang === 'ar';

  return (
    <footer className="border-t border-slate-800/80 bg-[#070A12] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
        <p className="text-sm text-slate-400">
          {copy.footer.copyrightPrefix}
          <span className="font-semibold text-slate-200">
            {isRtl ? OWNER_INFO.fullName : OWNER_INFO.fullNameEn}
          </span>
        </p>

        <nav
          aria-label={copy.footer.navAria}
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-400 sm:text-sm"
        >
          <a href="#home" className="transition-colors hover:text-white">
            {copy.nav.home}
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            {copy.nav.projects}
          </a>
          <a href="#services" className="transition-colors hover:text-white">
            {copy.nav.services}
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            {copy.nav.contact}
          </a>
        </nav>
      </div>
    </footer>
  );
}
