import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ExternalLink,
  Layers,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import {
  FILTER_CATEGORIES,
  projectsData,
  type Lang,
  type ProjectCategoryKey,
  type ProjectItem,
} from '../data/projects';
import { SITE_COPY } from '../data/translations';
import { filterProjects } from '../utils/portfolio';

interface ProjectsSectionProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORY_TEXT_COLORS: Record<ProjectItem['accentTone'], string> = {
  blue: 'text-blue-400',
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
};

function ProjectPreviewMedia({
  project,
  title,
}: {
  project: ProjectItem;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  const renderFallbackIcon = () => {
    if (project.categoryKey === 'medical') {
      return <Stethoscope className="h-9 w-9 text-blue-400" aria-hidden="true" />;
    }
    if (project.categoryKey === 'realestate') {
      return <Building2 className="h-9 w-9 text-amber-400" aria-hidden="true" />;
    }
    return <Sparkles className="h-9 w-9 text-emerald-400" aria-hidden="true" />;
  };

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-slate-900 via-[#0d162a] to-slate-950 p-6 text-center">
        {renderFallbackIcon()}
        <p className="font-display text-sm font-bold text-slate-100">
          {title.split('|')[0].trim()}
        </p>
        <p dir="ltr" className="text-xs text-slate-400">
          {project.fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

export function ProjectsSection({
  lang,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategoryKey, setActiveCategoryKey] =
    useState<ProjectCategoryKey>('all');
  const copy = SITE_COPY[lang].projects;
  const isRtl = lang === 'ar';
  const visibleProjects = filterProjects(projectsData, activeCategoryKey);

  const activeCategoryObj = FILTER_CATEGORIES.find(
    (c) => c.key === activeCategoryKey
  );
  const activeCategoryLabel =
    activeCategoryKey !== 'all'
      ? isRtl
        ? activeCategoryObj?.ar
        : activeCategoryObj?.en
      : undefined;

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="projects"
      className="border-b border-slate-800/80 bg-[#090D16] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

        {/* Single-Row Interactive Filter Bar + Count */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label={copy.filterAria}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategoryKey === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategoryKey(category.key)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-sm ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {isRtl ? category.ar : category.en}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-medium text-slate-400 tabular-nums shrink-0 sm:text-sm">
            {copy.countLabel(
              visibleProjects.length,
              projectsData.length,
              activeCategoryLabel
            )}
          </p>
        </div>

        {/* Projects Grid */}
        {visibleProjects.length > 0 ? (
          <div
            data-testid="projects-grid"
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project) => {
              const title = isRtl ? project.title : project.titleEn;
              const category = isRtl ? project.category : project.categoryEn;
              const description = isRtl
                ? project.shortDescription
                : project.shortDescriptionEn;
              const features = isRtl ? project.features : project.featuresEn;

              return (
                <article
                  key={project.id}
                  data-testid={`project-card-${project.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 transition-all duration-200 hover:border-blue-500/40"
                >
                  {/* Clickable Preview Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${copy.viewDetailsBtn}: ${title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                  >
                    <ProjectPreviewMedia project={project} title={title} />
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {/* Unboxed Category Metadata */}
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`font-semibold ${CATEGORY_TEXT_COLORS[project.accentTone]}`}
                      >
                        {category}
                      </span>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white transition-colors duration-150 group-hover:text-blue-300">
                      {title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {description}
                    </p>

                    {/* 3 Key Technical Features */}
                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-800/80 pt-4">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Primary Live Preview Action */}
                    <div className="mt-auto pt-6">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
                      >
                        <span>{copy.livePreview}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Subtle Interactive Footer CTA */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`${copy.cardFooterCta}: ${title}`}
                    className="flex min-h-[44px] w-full items-center justify-between border-t border-slate-800/80 bg-slate-950/40 px-5 py-3 text-xs font-semibold text-slate-300 transition-colors duration-150 hover:bg-slate-800/60 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:px-6"
                  >
                    <span>{copy.cardFooterCta}</span>
                    <DirectionalArrow
                      className={`h-4 w-4 shrink-0 text-blue-400 transition-transform duration-200 ${
                        isRtl
                          ? 'group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 px-6 py-12 text-center">
            <Layers className="h-8 w-8 text-slate-500" aria-hidden="true" />
            <p className="text-sm text-slate-300">{copy.emptyText}</p>
            <button
              type="button"
              onClick={() => setActiveCategoryKey('all')}
              className="mt-1 rounded-lg bg-blue-500 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-400"
            >
              {copy.resetFilter}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
