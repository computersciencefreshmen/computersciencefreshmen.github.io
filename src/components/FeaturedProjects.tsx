import { useId, useRef, useState, type ComponentType, type PointerEvent } from "react";
import { featuredProjects } from "../data/portfolio";
import { receipts } from "../data/receipts";
import { localize, translate } from "../i18n";
import type { Locale, Project } from "../types";
import { ArrowUpRight } from "./Icons";
import { Reveal } from "./Reveal";
import { CityScene } from "./CityScene";
import { PromptScene } from "./PromptScene";
import { ReceiptScene } from "./ReceiptScene";
import { TransitScene } from "./TransitScene";
import { AnatomyScene } from "./AnatomyScene";
import { ChineseScene, UncalqueScene } from "./LanguageScenes";
import { SentimentScene } from "./SentimentScene";
import "../styles/featured-projects.css";

const cities = ["Guangzhou", "Shanghai", "Beijing"];
const prompts = [
  "Plan a trip to Kyoto.",
  "Plan 3 days in Kyoto for ¥10,000 a day.",
  "Kyoto, 3 days, ¥10,000/day. Tabulate meals and transit by day.",
];

type PreviewSpec = {
  summary?: string;
  action: string;
  steps: string[];
  Scene: ComponentType<{ index: number; text: string }>;
};

const previews: Record<Project["id"], PreviewSpec> = {
  "study-in-china": {
    summary: "Compare Chinese universities, scholarships and cities in one interactive atlas.",
    action: "Next city",
    steps: cities,
    Scene: CityScene,
  },
  noteprompt: {
    summary: "Refine a rough prompt, save the versions that work and reuse them across AI models.",
    action: "Refine prompt",
    steps: prompts,
    Scene: PromptScene,
  },
  "japan-receipt-journal": {
    summary: "I turned 101 pages of receipts into a searchable record of ten days in Japan.",
    action: "Next receipt",
    steps: receipts.map(({ name, date, time, price }) => [name, date, time, price].join(" · ")),
    Scene: ReceiptScene,
  },
  "mtr-live": {
    action: "Next stop",
    steps: ["Central", "Admiralty", "Wan Chai"],
    Scene: TransitScene,
  },
  anatoflow: {
    action: "Move arm",
    steps: ["Extension", "Mid flexion", "Deep flexion"],
    Scene: AnatomyScene,
  },
  uncalque: {
    action: "Next phrase",
    steps: ["Hold a meeting.", "Give feedback.", "Friday works for me."],
    Scene: UncalqueScene,
  },
  "international-chinese-platform": {
    action: "Next character",
    steps: ["Mountain", "Water", "Moon"],
    Scene: ChineseScene,
  },
  "youtube-sentiment": {
    action: "Change mood",
    steps: ["Positive", "Neutral", "Negative"],
    Scene: SentimentScene,
  },
};

type Gesture = { id: number; x: number; y: number };

function Preview({ id, locale }: { id: Project["id"]; locale: Locale }) {
  const { steps, Scene, action } = previews[id];
  const [index, setIndex] = useState(0);
  const [reducedMotion] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)"));
  const gesture = useRef<Gesture | null>(null);
  const swiped = useRef(false);
  const description = useId();
  const step = translate(locale, steps[index]);
  const label = id === "noteprompt" && index === steps.length - 1 ? "Start over" : action;

  function advance(delta: number) {
    setIndex(current => (current + delta + steps.length) % steps.length);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const { currentTarget: target, clientX, clientY } = event;
    const start = gesture.current;
    if (!event.isPrimary || (start && start.id !== event.pointerId)) return;
    if (reducedMotion?.matches) return;
    if (event.pointerType === "mouse") {
      const rect = target.getBoundingClientRect();
      const axis = (value: number) => String(Math.max(-1, Math.min(1, value * 2 - 1)));
      target.style.setProperty("--px", axis((clientX - rect.left) / rect.width));
      target.style.setProperty("--py", axis((clientY - rect.top) / rect.height));
    }
    if (start) {
      const distance = Math.max(-48, Math.min(48, (clientX - start.x) * 0.48));
      target.style.setProperty("--drag", distance + "px");
    }
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    gesture.current = null;
    event.currentTarget.style.removeProperty("--drag");
    // Leave vertical pan and pinch zoom to the browser. Suppress the synthetic click after a drag.
    swiped.current = Math.max(Math.abs(dx), Math.abs(dy)) > 10;
    if (event.type === "pointerup" && Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy)) {
      advance(dx < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <button
        type="button"
        className={`project-preview project-preview--${id}`}
        aria-describedby={description}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          swiped.current = false;
          gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty("--px");
          event.currentTarget.style.removeProperty("--py");
        }}
        onClick={event => {
          if (!swiped.current || event.detail === 0) advance(1);
          swiped.current = false;
        }}
        onKeyDown={event => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            advance(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <Scene index={index} text={step} />
        <span className="preview-action">
          {translate(locale, label)}
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span aria-hidden="true" className="preview-position">
          {steps.map((name, i) => <span key={name} data-active={index === i} />)}
        </span>
      </button>
      <span className="preview-caption" aria-live="polite" aria-atomic="true" id={description}>
        {index + 1} / {steps.length} · {step}
      </span>
    </>
  );
}

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  featured?: boolean;
}

export function ProjectCard({ project, locale, featured = false }: ProjectCardProps) {
  const { id, title, liveUrl, repositoryUrl } = project;
  const Heading = featured ? "h3" : "h2";
  const visit = translate(locale, featured ? "Visit project" : "Live site");
  const source = translate(locale, "Source code");
  const summary = featured && previews[id].summary;

  return (
    <Reveal className="featured-item" rootMargin="0px 0px 80px">
      <article className={featured ? "featured-card" : "featured-card project-card"} aria-labelledby={`project-${id}`}>
        <Preview id={id} locale={locale} />
        <Heading id={`project-${id}`}>{title}</Heading>
        <p>{summary ? translate(locale, summary) : localize(project.description, locale)}</p>
        {!featured && (
          <ul className="tag-list" aria-label={translate(locale, "Technologies and areas")}>
            {project.technologies.map(technology => <li key={technology}>{translate(locale, technology)}</li>)}
          </ul>
        )}
        <div className="featured-links">
          {liveUrl && (
            <a className="text-link" href={liveUrl} target="_blank" rel="noreferrer" aria-label={`${visit}: ${title}`}>
              {visit}<ArrowUpRight />
            </a>
          )}
          <a className="text-link" href={repositoryUrl} target="_blank" rel="noreferrer" aria-label={`${source}: ${title}`}>
            {source}<ArrowUpRight />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function FeaturedProjects({ locale }: { locale: Locale }) {
  return (
    <div className="featured-grid">
      {featuredProjects.map(project => (
        <ProjectCard key={project.id} project={project} locale={locale} featured />
      ))}
    </div>
  );
}
