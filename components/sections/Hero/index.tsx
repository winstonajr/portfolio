"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PersonalInfo } from "@/types";

interface HeroProps {
  personalInfo: PersonalInfo;
}

const flagshipSpecimen = [
  {
    index: "01",
    title: "Finlo — Finanças Offline-First",
    stack: "(Kotlin, Go, SQLCipher)",
    domain: "MOBILE / SYNC",
  },
  {
    index: "02",
    title: "Argus — Monitor de Disponibilidade NOC",
    stack: "(Go, SSE, SQLite, Prometheus)",
    domain: "OBSERVABILIDADE",
  },
  {
    index: "03",
    title: "Koryvi — ERP & PDV",
    stack: "(Electron, React 19, Ed25519)",
    domain: "DESKTOP / CRYPTO",
  },
];

export default function Hero({ personalInfo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="hero-blueprint-grid mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="font-mono-tech mb-5 flex items-center gap-2.5 text-xs font-medium tracking-wider text-[var(--text-primary)] uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-[var(--accent-cobalt)]"
              />
              <span>Sistemas em produção // SEMIT</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
              Engenharia de sistemas distribuídos, Back-End e Mobile Offline-First
            </h1>

            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Arquitetura e entrega de sistemas resilientes em Go, Java/Spring Boot, Kotlin e TypeScript na SEMIT.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex h-11 items-center bg-[var(--accent-primary)] px-6 text-sm font-semibold text-[var(--accent-primary-fg)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                Ver sistemas em produção
              </a>

              <a
                href={personalInfo.curriculumLink}
                download
                className="inline-flex h-11 items-center border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                Baixar currículo
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <p className="font-mono-tech mb-2 text-xs text-[var(--text-muted)] uppercase">
              FIG. 01 — ENG. SOFTWARE
            </p>
            <div className="border border-[var(--border-strong)] bg-[var(--bg-muted)]">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden">
                <Image
                  src="/me.png"
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  priority
                  draggable={false}
                  className="object-cover object-top grayscale contrast-105 select-none"
                />
              </div>
            </div>
            <p className="font-mono-tech mt-2 text-xs text-[var(--text-secondary)] uppercase">
              BASE: GO · JAVA · KOTLIN · TS
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--border-hairline)]">
          <div className="divide-y divide-[var(--border-hairline)]">
            {flagshipSpecimen.map((item) => (
              <a
                key={item.index}
                href="#projects"
                className="grid grid-cols-1 items-center gap-2 py-3.5 transition-colors hover:bg-[var(--bg-surface)]/70 sm:grid-cols-12 sm:gap-4"
              >
                <div className="flex items-center gap-4 sm:col-span-5">
                  <span className="font-mono-tech text-xs font-medium text-[var(--text-muted)]">
                    {item.index}
                  </span>
                  <span className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                    {item.title}
                  </span>
                </div>

                <div className="font-mono-tech text-xs text-[var(--text-secondary)] sm:col-span-4">
                  {item.stack}
                </div>

                <div className="font-mono-tech flex items-center gap-2 text-xs font-medium text-[var(--accent-cobalt)] sm:col-span-3 sm:justify-end">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 bg-[var(--accent-cobalt)]"
                  />
                  <span>{item.domain}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
