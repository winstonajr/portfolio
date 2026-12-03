"use client";

import React from "react";
import { SkillsData } from "@/types";
import * as LucideIcons from "lucide-react";
import * as SimpleIcons from "react-icons/si";
import * as TablerIcons from "react-icons/tb";

interface SkillsProps {
  skills: SkillsData;
}

type IconComponent = React.ComponentType<{ size?: number }>;

export default function Skills({ skills }: SkillsProps) {
  const getIcon = (iconName: string, size = 16) => {
    const lucideMap = LucideIcons as unknown as Record<string, IconComponent>;
    const simpleMap = SimpleIcons as unknown as Record<string, IconComponent>;
    const tablerMap = TablerIcons as unknown as Record<string, IconComponent>;

    const Icon =
      lucideMap[iconName] || simpleMap[iconName] || tablerMap[iconName] || LucideIcons.Code2;
    return <Icon size={size} />;
  };

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Stack tecnológica
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Linguagens, frameworks, bancos de dados e ferramentas de infraestrutura utilizados no desenvolvimento de ponta a ponta.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-l border-[var(--border-hairline)] md:grid-cols-3">
          {skills.categories.map((category) => (
            <div
              key={category.title}
              className="border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-7"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] pb-4">
                <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-cobalt)]">
                  {getIcon(category.icon, 16)}
                </span>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span className="text-[var(--text-muted)]">{getIcon(skill.icon, 14)}</span>
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
