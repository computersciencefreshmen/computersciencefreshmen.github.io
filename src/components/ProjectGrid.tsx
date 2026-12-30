import { localize, translate, locales, projectCount } from "../i18n";
import { useMemo, useState } from "react";
import { projects } from "../data/portfolio";
import type { Locale } from "../types";
import { ProjectCard } from "./FeaturedProjects";

interface ProjectGridProps {
  locale: Locale;
}

type ProjectFilter = "all" | "products" | "research";

export function ProjectGrid({ locale }: ProjectGridProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const normalizedQuery = query.trim().normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase(locale);
  const searchIndex = useMemo(
    () =>
      projects.map((project) => ({
        project,
        text: [
          project.title,
          ...locales.map(({ code }) => localize(project.description, code)),
          ...locales.map(({ code }) => localize(project.eyebrow, code)),
          ...locales.flatMap(({ code }) =>
            project.technologies.map((technology) => translate(code, technology)),
          ),
        ]
          .join(" ")
          .normalize("NFKD")
          .replace(/\p{M}/gu, "")
          .toLocaleLowerCase(locale),
      })),
    [locale],
  );
  const searchedProjects = searchIndex
    .filter(({ text }) => text.includes(normalizedQuery))
    .map(({ project }) => project);
  const matchesFilter = (project: (typeof projects)[number], value: ProjectFilter) =>
    value === "all" || (value === "products" ? Boolean(project.liveUrl) : !project.liveUrl);
  const visibleProjects = searchedProjects.filter((project) => matchesFilter(project, filter));
  const filters: Array<{ value: ProjectFilter; label: string }> = [
    { value: "all", label: localize({ en: "All", zh: "全部" }, locale) },
    { value: "products", label: localize({ en: "Products", zh: "产品" }, locale) },
    { value: "research", label: localize({ en: "Research", zh: "研究" }, locale) },
  ];

  function clearFilters() {
    setQuery("");
    setFilter("all");
  }

  return (
    <section id="work" className="page-section project-page" aria-labelledby="work-title">
      <header className="page-heading">
        <h1 id="work-title">{localize({ en: "Projects", zh: "精选项目" }, locale)}</h1>
        <p>{localize({ en: "Click or swipe a preview to try it.", zh: "点击或左右滑动卡片，体验项目演示。" }, locale)}</p>
      </header>

      <div className="project-controls">
        <div className="project-search">
          <label htmlFor="project-search">{localize({ en: "Search projects", zh: "搜索项目" }, locale)}</label>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
          </svg>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={localize({ en: "Name, keyword, or technology…", zh: "项目名称、关键词或技术…" }, locale)}
            aria-controls="project-results"
          />
        </div>
        <div className="project-filters" role="group" aria-label={localize({ en: "Project category", zh: "项目分类" }, locale)}>
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              aria-controls="project-results"
              onClick={() => setFilter(value)}
            >
              {label} <span>{searchedProjects.filter((project) => matchesFilter(project, value)).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="project-results-meta">
        <p role="status" aria-live="polite">
          {projectCount(visibleProjects.length, locale)}
        </p>
        {(query || filter !== "all") && (
          <button type="button" className="text-button" onClick={clearFilters}>
            {localize({ en: "Clear filters", zh: "清除筛选" }, locale)}
          </button>
        )}
      </div>

      <div id="project-results" className="featured-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} locale={locale} />
        ))}
        {visibleProjects.length === 0 && (
          <div className="project-empty">
            <h2>{localize({ en: "No projects found", zh: "没有匹配的项目" }, locale)}</h2>
            <p>{localize({ en: "Try another keyword, or clear the filters to see all projects.", zh: "试试其他关键词，或清除筛选查看全部项目。" }, locale)}</p>
            <button type="button" className="button button--primary" onClick={clearFilters}>
              {localize({ en: "Show all projects", zh: "查看全部项目" }, locale)}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
