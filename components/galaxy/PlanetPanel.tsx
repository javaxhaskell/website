"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { CSSProperties } from "react";
import {
  aboutContent,
  experienceEntries,
  EXPERIENCE_LINKEDIN_URL,
  getPlanet,
  projects,
  type AboutLink,
  type PlanetId,
} from "@/data/portfolio";
import { detailVariants, quickTransition } from "@/lib/motion";
import { useSound } from "@/lib/sound";
import { useToast } from "@/lib/toast";
import { cn, isPlaceholderUrl } from "@/lib/utils";

type Props = {
  planetId: PlanetId | null;
  onClose: () => void;
};

function AboutPanel() {
  const { play } = useSound();
  const { showToast } = useToast();

  const handleLink = async (link: AboutLink) => {
    if (link.copyText) {
      try {
        await navigator.clipboard.writeText(link.copyText);
        play("select");
        showToast("Gmail copied");
      } catch {
        showToast("Could not copy");
      }
      return;
    }

    if (!link.url || isPlaceholderUrl(link.url)) return;
    play("select");
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <h2 className="planet-panel__name">{aboutContent.name}</h2>
      <p className="planet-panel__summary">{aboutContent.bio}</p>
      <ul className="planet-panel__bullets">
        {aboutContent.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="planet-panel__social">
        {aboutContent.links.map((link) => (
          <motion.button
            key={link.label}
            type="button"
            className={cn(
              "planet-panel__social-link",
              link.label === "GitHub" && "planet-panel__social-link--github",
            )}
            aria-label={link.label}
            onClick={() => void handleLink(link)}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={quickTransition}
          >
            <img src={link.icon} alt="" aria-hidden />
          </motion.button>
        ))}
      </div>
    </>
  );
}

function ProjectsPanel() {
  const { play } = useSound();

  const openProjectUrl = (url: string) => {
    if (isPlaceholderUrl(url)) return;
    play("select");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="planet-panel__stack">
      {projects.map((project) => (
        <article key={project.id} className="planet-panel__card">
          {project.logo ? (
            <button
              type="button"
              className="planet-panel__project-logo"
              aria-label={`Open ${project.title}`}
              onClick={() => {
                const url = project.logoUrl ?? project.primaryUrl;
                if (url) openProjectUrl(url);
              }}
            >
              <img src={project.logo} alt="" aria-hidden />
            </button>
          ) : (
            <h3 className="planet-panel__card-title">{project.title}</h3>
          )}
          <p className="planet-panel__card-summary">{project.summary}</p>
          {project.image ? (
            <button
              type="button"
              className={cn(
                "planet-panel__project-image",
                project.image.variant === "dark" && "planet-panel__project-image--dark",
              )}
              aria-label={`Open ${project.title}`}
              onClick={() => openProjectUrl(project.image!.href ?? project.image!.src)}
            >
              <img src={project.image.src} alt={project.image.alt} />
            </button>
          ) : null}
          <ul className="planet-panel__bullets planet-panel__bullets--compact">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="planet-panel__tags">
            {project.tags.map((t) => (
              <span key={t} className="planet-panel__tag">{t}</span>
            ))}
          </div>
          {project.primaryUrl ? (
            <div className="planet-panel__actions planet-panel__actions--inline">
              <motion.button
                type="button"
                className="planet-panel__social-link planet-panel__social-link--github"
                aria-label={`${project.title} on GitHub`}
                onClick={() => openProjectUrl(project.primaryUrl!)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={quickTransition}
              >
                <img src="/icons/social/github.png" alt="" aria-hidden />
              </motion.button>
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function ExperiencePanel() {
  const { play } = useSound();

  return (
    <>
      <p className="planet-panel__summary">
        Internships and programmes across finance, engineering, and media.
      </p>
      <ul className="planet-panel__experience">
        {experienceEntries.map((entry) => (
          <li key={entry.title}>
            <a
              href={entry.url ?? EXPERIENCE_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="planet-panel__experience-link"
              onClick={() => play("select")}
            >
              <div
                className={cn(
                  "planet-panel__experience-logo",
                  entry.logoTreatment === "screen" && "planet-panel__experience-logo--screen",
                  entry.logoScale ? "planet-panel__experience-logo--zoom" : undefined,
                )}
              >
                <img
                  src={entry.logo}
                  alt=""
                  aria-hidden
                  style={entry.logoScale ? { transform: `scale(${entry.logoScale})` } : undefined}
                />
              </div>
              <div className="planet-panel__experience-body">
                <strong>{entry.title}</strong>
                <span>{entry.detail}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function PanelContent({ planetId }: { planetId: PlanetId }) {
  if (planetId === "about") return <AboutPanel />;
  if (planetId === "projects") return <ProjectsPanel />;
  return <ExperiencePanel />;
}

export function PlanetPanel({ planetId, onClose }: Props) {
  const { play } = useSound();
  const planet = planetId ? getPlanet(planetId) : undefined;

  return (
    <AnimatePresence>
      {planet && (
        <motion.div
          key={planet.id}
          className="planet-panel"
          variants={detailVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-labelledby="planet-panel-title"
        >
          <div
            className="planet-panel__backdrop"
            onClick={() => {
              play("back");
              onClose();
            }}
            aria-hidden="true"
          />

          <div
            className="planet-panel__frame"
            style={{ "--panel-accent": planet.accentColor } as CSSProperties}
          >
            <div className="planet-panel__glass">
              <button
                type="button"
                className="planet-panel__back"
                onClick={() => {
                  play("back");
                  onClose();
                }}
              >
                ← Return to Galaxy
              </button>

              <header className="planet-panel__header">
                <h2 id="planet-panel-title" className="planet-panel__title">
                  {planet.title}
                </h2>
                {planet.subtitle ? (
                  <p className="planet-panel__subtitle">{planet.subtitle}</p>
                ) : null}
              </header>

              <div className="planet-panel__body">
                <PanelContent planetId={planet.id} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
