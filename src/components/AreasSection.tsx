"use client";

import { Gavel, Scale, FileText, AlertTriangle, Shield, TrendingUp } from "lucide-react";

const areas = [
  {
    icon: Gavel,
    title: "Tribunal do Júri",
    desc: "Defesa especializada em crimes dolosos contra a vida. Estratégia processual completa desde a fase policial até o plenário.",
    highlight: "Maior competência técnica",
  },
  {
    icon: Scale,
    title: "Habeas Corpus",
    desc: "Atuação imediata para garantir a liberdade de locomoção. Recursos urgentes em qualquer instância, incluindo STJ e STF.",
    highlight: "Resultados em 24-48h",
  },
  {
    icon: FileText,
    title: "Recursos Criminais",
    desc: "Elaboração de recursos técnicos com altíssima taxa de sucesso. Apelações, embargos, recursos especiais e extraordinários.",
    highlight: "92% de provimento",
  },
  {
    icon: AlertTriangle,
    title: "Crimes Financeiros",
    desc: "Defesa em casos de lavagem de dinheiro, crimes tributários, estelionato e fraudes complexas com perícia especializada.",
    highlight: "Expertise contábil-jurídica",
  },
  {
    icon: Shield,
    title: "Tráfico e Entorpecentes",
    desc: "Defesa estratégica em casos de tráfico de drogas. Diferenciação entre tráfico e uso, análise de provas e flagrantes nulos.",
    highlight: "Análise pericial criteriosa",
  },
  {
    icon: TrendingUp,
    title: "Crimes Corporativos",
    desc: "Defesa de executivos e empresários em crimes empresariais, concorrência desleal, crimes ambientais e responsabilidade penal.",
    highlight: "Proteção da carreira",
  },
];

export default function AreasSection() {
  return (
    <section id="areas" style={{ background: "var(--black-900)", padding: "6rem 1.5rem" }}>
      <div className="container-law">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span className="section-label">Especialidades</span>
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
            Áreas de Atuação
          </h2>
          <p style={{ color: "var(--neutral-400)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7, fontSize: "1rem" }}>
            Defesa criminal abrangente em todas as frentes do direito penal,
            com foco em resultados e proteção integral dos direitos do cliente.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {areas.map((area, i) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="card-glass"
                style={{
                  padding: "2rem",
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {/* Ícone */}
                <div style={{
                  width: 56,
                  height: 56,
                  background: "rgba(249,197,64,0.08)",
                  border: "1px solid var(--border-default)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  transition: "var(--transition-base)",
                }}>
                  <Icon size={24} color="var(--gold-400)" strokeWidth={1.5} />
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--neutral-100)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {area.title}
                </h3>
                <p style={{ color: "var(--neutral-400)", lineHeight: 1.7, fontSize: "0.9375rem", marginBottom: "1.25rem" }}>
                  {area.desc}
                </p>

                {/* Badge de destaque */}
                <span style={{
                  display: "inline-block",
                  padding: "0.25rem 0.75rem",
                  background: "rgba(249,197,64,0.06)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "100px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--gold-500)",
                  letterSpacing: "0.05em",
                }}>
                  {area.highlight}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
