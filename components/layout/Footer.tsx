import { PersonalInfo } from "@/types";
import { Github, Linkedin, Instagram } from "lucide-react";

export default function Footer({
  personalInfo,
}: {
  personalInfo: PersonalInfo;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-extrabold uppercase text-[var(--text-primary)]">
            {personalInfo.name}
          </p>
          <p className="font-mono-tech mt-1 text-xs text-[var(--text-muted)]">
            &copy; {currentYear} · São Luís, MA · Engenharia de Software
          </p>
        </div>

        <nav
          aria-label="Links do rodapé"
          className="flex flex-wrap gap-6 text-xs font-medium text-[var(--text-secondary)]"
        >
          <a href="#about" className="transition-colors hover:text-[var(--text-primary)]">
            Sobre
          </a>
          <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
            Projetos
          </a>
          <a href="#skills" className="transition-colors hover:text-[var(--text-primary)]">
            Habilidades
          </a>
          <a href="#journey" className="transition-colors hover:text-[var(--text-primary)]">
            Trajetória
          </a>
          <a href="#certifications" className="transition-colors hover:text-[var(--text-primary)]">
            Certificações
          </a>
          <a href="#contact" className="transition-colors hover:text-[var(--text-primary)]">
            Contato
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Github size={15} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Instagram size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
