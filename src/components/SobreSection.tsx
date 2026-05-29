"use client";

import Image from "next/image";
import { Award, BookOpen, GraduationCap, Shield } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    title: "Formação Acadêmica",
    text: "Graduado em Direito pela USP. Mestre em Direito Processual Penal pela PUC-SP.",
  },
  {
    icon: Award,
    title: "Reconhecimentos",
    text: "Indicado ao prêmio Lawyers Brasil 2019 e 2022. Membro da Comissão de Direito Criminal da OAB/SP.",
  },
  {
    icon: BookOpen,
    title: "Autor",
    text: "Co-autor do livro 'Defesa Criminal Estratégica' e articulista em revistas jurídicas especializadas.",
  },
  {
    icon: Shield,
    title: "Especialização",
    text: "Especialista em Tribunal do Júri, Habeas Corpus, Recursos Criminais e casos de alta complexidade.",
  },
];

export default function SobreSection() {
  return (
    <section id="sobre" style={{ background: "var(--black-800)", padding: "6rem 1.5rem" }}>
      <div className="container-law">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* Imagem */}
          <div
            style={{
              position: "relative",
              maxWidth: "420px",
              margin: "0 auto",
              width: "100%",
            }}
          >
            {/* Frame dourado */}
            <div
              style={{
                position: "absolute",
                top: "-16px",
                left: "-16px",
                right: "16px",
                bottom: "16px",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-lg)",
                background: "var(--gradient-gold-subtle)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                aspectRatio: "3/4",
                boxShadow: "var(--shadow-dark)",
              }}
            >
              <Image
                src="/images/lawyer-portrait_1780058921.png"
                alt="Dr. Rafael Mendonça — Advogado Criminalista"
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                loading="lazy"
              />
              {/* Overlay sutil */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Badge flutuante */}
            <div
              style={{
                position: "absolute",
                bottom: "24px",
                right: "-12px",
                zIndex: 2,
                background: "var(--gradient-gold)",
                borderRadius: "var(--radius-md)",
                padding: "0.75rem 1.25rem",
                boxShadow: "var(--shadow-gold-md)",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", fontWeight: 800, color: "var(--black-900)", lineHeight: 1 }}>20+</div>
              <div style={{ fontSize: "0.6875rem", fontWeight: 700, color: "var(--black-700)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2 }}>Anos de Carreira</div>
            </div>
          </div>

          {/* Conteúdo */}
          <div>
            <span className="section-label">Quem Sou</span>
            <span className="gold-line" />
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 800,
                color: "var(--neutral-100)",
                marginBottom: "1.25rem",
                lineHeight: 1.1,
              }}
            >
              Dr. Rafael Mendonça
            </h2>
            <p
              style={{
                color: "var(--neutral-300)",
                fontSize: "1.0625rem",
                lineHeight: 1.8,
                marginBottom: "1rem",
              }}
            >
              Há mais de duas décadas dedicando minha vida à defesa criminal, acredito que todo
              cidadão merece uma defesa técnica e apaixonada, independente da gravidade das acusações.
            </p>
            <p
              style={{
                color: "var(--neutral-400)",
                fontSize: "1rem",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
              }}
            >
              Minha abordagem combina rigor técnico, estratégia processual e profundo conhecimento
              das nuances do sistema penal brasileiro. Cada caso é tratado com a máxima atenção
              e comprometimento que sua vida e liberdade merecem.
            </p>

            {/* Credenciais */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {credentials.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.title}
                    style={{
                      display: "flex",
                      gap: "1rem",
                      padding: "1rem",
                      background: "var(--black-700)",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid var(--border-subtle)",
                      transition: "var(--transition-fast)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border-default)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                    }}
                  >
                    <div style={{
                      width: 40,
                      height: 40,
                      background: "rgba(249,197,64,0.1)",
                      border: "1px solid var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Icon size={18} color="var(--gold-400)" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--neutral-100)", fontSize: "0.9375rem", marginBottom: "0.25rem" }}>{c.title}</div>
                      <div style={{ color: "var(--neutral-400)", fontSize: "0.875rem", lineHeight: 1.6 }}>{c.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
