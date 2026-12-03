"use client";

import React from "react";
import { PersonalInfo } from "@/types";

interface AboutProps {
  personalInfo: PersonalInfo;
}

const highlights = [
  {
    label: "Atuação atual",
    value: "SEMIT / SUAS",
    detail: "APIs em Java/Spring Boot (Blue/Green), observabilidade em Go e app Flutter",
  },
  {
    label: "Experiência anterior",
    value: "QaCoders Academy",
    detail: "1 ano em Front-End com Next.js, TypeScript, Clean Architecture e MVC",
  },
  {
    label: "Formação",
    value: "ADS & ICT",
    detail: "Análise e Desenv. de Sistemas (Facint) e base em C&T (UFMA)",
  },
  {
    label: "Modelo de trabalho",
    value: "São Luís / Remoto",
    detail: "Disponível para atuação presencial, híbrida ou 100% remota",
  },
];

export default function About({ personalInfo }: AboutProps) {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Sobre
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Engenharia orientada a confiabilidade, código limpo e sistemas que sustentam operação real.
            </p>

            <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">Idiomas</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex justify-between gap-4">
                  <span className="font-medium text-[var(--text-primary)]">Português</span>
                  <span className="text-[var(--text-secondary)]">Nativo</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="font-medium text-[var(--text-primary)]">Inglês</span>
                  <span className="text-[var(--text-secondary)]">Leitura e escrita técnica</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {personalInfo.about.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 border-t border-l border-[var(--border-hairline)] sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
                >
                  <p className="font-mono-tech text-xs text-[var(--accent-cobalt)]">
                    {item.label}
                  </p>
                  <p className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
