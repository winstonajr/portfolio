"use client";

import React, { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/types";

interface ProjectsProps {
  projects: Project[];
}

type CategoryType = "all" | "systems" | "web";

const isSystemProject = (project: Project) =>
  project.technologies.some((tech) =>
    ["Kotlin", "Android", "Go", "Electron", "Flutter", "Room", "SQLCipher", "Ed25519"].includes(
      tech
    )
  );

const getArchitectureDomain = (project: Project) => {
  if (project.name.includes("Finlo")) return "Mobile Offline-First · Kotlin & Go";
  if (project.name.includes("Argus")) return "Observabilidade NOC · Go & Prometheus";
  if (project.name.includes("Koryvi")) return "ERP Desktop & PDV · Electron & Ed25519";
  if (project.name.includes("DashDrop")) return "Self-Hosted LAN · Go & sqlc";
  if (project.name.includes("Órbita")) return "Protocolo de Rede · Android TV v2";
  if (project.name.includes("FinanTrack")) return "Full Stack · REST API & JWT";
  return "Plataforma Web & CMS";
};

export default function Projects({ projects }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all");

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "systems") return isSystemProject(project);
    return !isSystemProject(project);
  });

  const categories: { id: CategoryType; label: string; count: number }[] = [
    { id: "all", label: "Todos os projetos", count: projects.length },
    {
      id: "systems",
      label: "Sistemas, Back-End & Mobile",
      count: projects.filter(isSystemProject).length,
    },
    {
      id: "web",
      label: "Web Full Stack & APIs",
      count: projects.filter((p) => !isSystemProject(p)).length,
    },
  ];

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Projetos em destaque
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Sistemas distribuídos, aplicativos mobile Offline-First, ferramentas desktop criptográficas e plataformas web com foco em resiliência.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono-tech opacity-80">{cat.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <article
              key={project.name}
              className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              <div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech flex items-center gap-2 text-xs text-[var(--accent-cobalt)]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 bg-[var(--accent-cobalt)]"
                      />
                      {getArchitectureDomain(project)}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[var(--border-hairline)] px-6 py-4 sm:px-7">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-5 border-t border-[var(--border-hairline)] pt-3.5 text-xs font-semibold">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <Github size={14} />
                      <span>Repositório</span>
                    </a>
                  ) : (
                    <span className="font-mono-tech text-[11px] font-normal text-[var(--text-muted)]">
                      Código privado
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-primary-hover)] hover:underline"
                    >
                      <ExternalLink size={14} />
                      <span>
                        {project.liveUrl.includes("hub.docker.com")
                          ? "Docker Hub"
                          : "Acessar produção"}
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
