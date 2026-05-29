"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Eduardo M.",
    role: "Empresário — São Paulo, SP",
    initials: "CE",
    stars: 5,
    text: "Fui acusado injustamente de fraude e enfrentei a possibilidade de 12 anos de prisão. O Dr. Rafael construiu uma defesa brilhante. Fui absolvido. Ele não é apenas um advogado — é alguém que luta de verdade pela sua liberdade.",
    case: "Absolvição em crime financeiro",
  },
  {
    name: "Família Rodrigues",
    role: "Caso de homicídio — Interior de SP",
    initials: "FR",
    stars: 5,
    text: "Nosso filho foi preso injustamente. Em menos de 48 horas, o Dr. Rafael havia impetrado um habeas corpus e ele estava em casa. A competência técnica aliada à humanidade no atendimento foi o que nos salvou.",
    case: "Habeas Corpus urgente",
  },
  {
    name: "Mariana T.",
    role: "Ex-diretora — São Paulo, SP",
    initials: "MT",
    stars: 5,
    text: "Passei por um pesadelo judicial que durou dois anos. Com o Dr. Rafael, a minha pena foi reduzida de 15 para 4 anos e pude ir para o regime aberto. Hoje estou livre e reconstruindo minha vida. Sou eternamente grata.",
    case: "Redução de pena em recurso",
  },
  {
    name: "Roberto A.",
    role: "Motorista — Grande São Paulo, SP",
    initials: "RA",
    stars: 5,
    text: "Fui preso em um flagrante completamente irregular. O Dr. Rafael identificou as nulidades imediatamente e no júri popular saí com absolvição unânime. Profissional excepcional, humanizado e altamente competente.",
    case: "Absolvição no Tribunal do Júri",
  },
];

export default function DepoimentosSection() {
  return (
    <section id="depoimentos" style={{ background: "var(--black-900)", padding: "6rem 1.5rem" }}>
      <div className="container-law">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span className="section-label">Testemunhos</span>
          <span className="gold-line-center" />
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.875rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "var(--neutral-100)",
              marginBottom: "1rem",
            }}
          >
            O que dizem nossos clientes
          </h2>
          <p style={{ color: "var(--neutral-400)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Histórias reais de pessoas que confiaram sua liberdade e dignidade ao nosso escritório.
          </p>
          <p style={{ color: "var(--neutral-500)", fontSize: "0.75rem", marginTop: "0.5rem", fontStyle: "italic" }}>
            * Depoimentos fictícios para fins ilustrativos.
          </p>
        </div>

        {/* Grid de depoimentos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="card-glass"
              style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}
            >
              {/* Quote icon */}
              <Quote size={28} color="var(--gold-700)" style={{ opacity: 0.6 }} />

              {/* Stars */}
              <div style={{ display: "flex", gap: "0.25rem" }}>
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} size={14} color="var(--gold-400)" fill="var(--gold-400)" />
                ))}
              </div>

              {/* Text */}
              <p style={{ color: "var(--neutral-300)", lineHeight: 1.8, fontSize: "0.9375rem", flex: 1, fontStyle: "italic" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Case badge */}
              <div style={{
                padding: "0.375rem 0.75rem",
                background: "rgba(249,197,64,0.06)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "100px",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--gold-600)",
                letterSpacing: "0.05em",
                display: "inline-block",
                alignSelf: "flex-start",
              }}>
                {t.case}
              </div>

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "var(--gradient-gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                  color: "var(--black-900)",
                  flexShrink: 0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--neutral-200)", fontSize: "0.9375rem" }}>{t.name}</div>
                  <div style={{ color: "var(--neutral-500)", fontSize: "0.8125rem" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Faixa de credibilidade */}
        <div
          style={{
            marginTop: "4rem",
            padding: "2.5rem",
            background: "var(--gradient-gold-subtle)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-xl)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "2rem",
            textAlign: "center",
          }}
        >
          {[
            { value: "500+", label: "Clientes Atendidos" },
            { value: "20+", label: "Anos de Experiência" },
            { value: "98%", label: "Taxa de Satisfação" },
            { value: "3", label: "Instâncias de Atuação" },
          ].map((s) => (
            <div key={s.value}>
              <div className="stat-number">{s.value}</div>
              <div style={{ color: "var(--neutral-400)", fontSize: "0.875rem", marginTop: "0.375rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
