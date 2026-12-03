"use client";

import React from "react";
import { useGoogleFormSubmit } from "@/hooks/useGoogleFormSubmit";
import { Mail, Send, CheckCircle2, Linkedin, Github } from "lucide-react";

export default function Contact() {
  const { isSubmitting, statusMessage, submitForm } = useGoogleFormSubmit();

  const formsName = process.env.NEXT_PUBLIC_ENTRY_NAME;
  const formsEmail = process.env.NEXT_PUBLIC_ENTRY_EMAIL;
  const formsMessage = process.env.NEXT_PUBLIC_ENTRY_MENSAGEM;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const formUrl = process.env.NEXT_PUBLIC_GOOGLE_FORM_URL as string;
    await submitForm(formData, formUrl);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg-canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Contato
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Aberto a oportunidades em Engenharia de Software (Full Stack, Back-End ou Mobile), projetos corporativos e colaborações técnicas.
            </p>

            <div className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                E-mail direto
              </p>
              <a
                href="mailto:winston.almeidamjr@gmail.com"
                className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] sm:text-base break-all"
              >
                <Mail size={16} className="shrink-0 text-[var(--accent-primary)]" />
                <span>winston.almeidamjr@gmail.com</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://linkedin.com/in/winstonajr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/winstonajr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name={formsName}
                    required
                    placeholder="Nome completo"
                    className="h-11 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Seu e-mail
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name={formsEmail}
                    required
                    placeholder="voce@empresa.com"
                    className="h-11 w-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name={formsMessage}
                  required
                  rows={4}
                  placeholder="Descreva a vaga, projeto ou assunto técnico..."
                  className="w-full resize-y border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-[var(--accent-primary)] px-6 text-sm font-semibold text-[var(--accent-primary-fg)] transition-colors hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <span>Enviando...</span>
                ) : (
                  <>
                    <span>Enviar mensagem</span>
                    <Send size={15} />
                  </>
                )}
              </button>

              {statusMessage && (
                <div
                  role="status"
                  className="flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
                >
                  <CheckCircle2 size={16} className="shrink-0 text-[var(--accent-primary)]" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
