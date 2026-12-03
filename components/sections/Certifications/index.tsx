"use client";

import React from "react";
import { Certification } from "@/types";

interface CertificationsProps {
  certifications: Certification[];
}

export default function Certifications({ certifications }: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Certificações e formação complementar
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Especializações técnicas em Go, Java, arquitetura de microsserviços, Docker, Next.js e bancos de dados.
            </p>
          </div>
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            {certifications.length} registros
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-l border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <div
              key={`${cert.title}-${index}`}
              className="flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6"
            >
              <div>
                <p className="font-mono-tech text-xs text-[var(--accent-cobalt)]">
                  {cert.period}
                </p>
                <h3 className="font-display mt-2 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </div>
              <p className="mt-4 text-xs font-medium text-[var(--text-secondary)]">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
