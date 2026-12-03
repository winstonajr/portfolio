"use client";

import React from "react";
import { Experience } from "@/types";

interface JourneyProps {
  experiences: Experience[];
}

const getTypeLabel = (type: Experience["type"]) => {
  switch (type) {
    case "work":
      return "Experiência profissional";
    case "education":
      return "Formação acadêmica";
    case "volunteer":
      return "Atuação voluntária";
  }
};

export default function Journey({ experiences }: JourneyProps) {
  return (
    <section
      id="journey"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Trajetória
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Experiência prática em engenharia de sistemas, atuação voluntária e formação acadêmica.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {experiences.map((exp, index) => (
            <article
              key={`${exp.company}-${index}`}
              className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <p className="font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                  {exp.period}
                </p>
                <p className="font-mono-tech mt-1.5 text-xs text-[var(--accent-cobalt)]">
                  {getTypeLabel(exp.type)}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {exp.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                  {exp.company}
                </p>
                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
