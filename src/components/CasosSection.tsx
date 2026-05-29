"use client";

import { useState } from "react";
import { CheckCircle, ChevronRight, Scale, Shield, Gavel } from "lucide-react";

const cases = [
  {
    id: 1,
    category: "Tribunal do Júri",
    icon: Gavel,
    title: "Absolvição em caso de homicídio qualificado",
    year: "2023",
    location: "São Paulo, SP",
    charge: "Homicídio Doloso Qualificado — Art. 121 §2º CP",
    situation:
      "Cliente acusado de homicídio qualificado com premeditação após conflito de terras no interior paulista. Provas aparentemente sólidas: testemunhas do MP e laudo pericial desfavorável.",
    strategy:
      "Demonstração de inconsistências nas testemunhas do MP. Contratação de perito independente que invalidou o laudo oficial. Tese de legítima defesa com rigorosa demonstração técnica.",
    result: "Absolvido por unanimidade pelo Tribunal Popular.",
    verdict: "ABSOLVIDO",
    verdictColor: "#25d366",
  },
  {
    id: 2,
    category: "Habeas Corpus",
    icon: Shield,
    title: "Liberdade obtida em 36 horas via HC",
    year: "2022",
    location: "São Paulo, SP",
    charge: "Tráfico de Drogas — Art. 33 Lei 11.343/06",
    situation:
      "Cliente preso em flagrante com 500g de substância. Prisão decretada preventivamente. Família sem recursos para fiança. Flagrante com irregularidades procedimentais.",
    strategy:
      "Identificação de nulidade na abordagem policial — violação ao art. 244 do CPP. Impetração imediata de HC no TJSP com pedido liminar detalhado e robusto.",
    result: "Liminar concedida em 36h. Cliente solto com concessão da ordem de HC.",
    verdict: "LIBERDADE GARANTIDA",
    verdictColor: "var(--gold-400)",
  },
  {
    id: 3,
    category: "Recurso Criminal",
    icon: Scale,
    title: "Redução de pena de 15 para 4 anos",
    year: "2023",
    location: "São Paulo, SP",
    charge: "Roubo Majorado — Art. 157 §2º CP",
    situation:
      "Cliente condenado a 15 anos de reclusão em regime fechado. Sentença com exasperações excessivas e análise equivocada das circunstâncias judiciais desfavoráveis.",
    strategy:
      "Apelação criminal demonstrando excesso nas circunstâncias judiciais. Reconhecimento de atenuante obrigatória não aplicada. Tese subsidiária de participação de menor importância.",
    result: "Pena reduzida para 4 anos. Regime aberto. Cliente livre após recurso.",
    verdict: "PENA REDUZIDA 73%",
    verdictColor: "var(--gold-400)",
  },
  {
    id: 4,
    category: "Crime Financeiro",
    icon: Scale,
    title: "Absolvição em fraude bancária milionária",
    year: "2022",
    location: "São Paulo, SP",
    charge: "Estelionato e Lavagem de Dinheiro — Arts. 171 e 1º Lei 9.613/98",
    situation:
      "Diretor financeiro de empresa acusado de organizar esquema de fraude bancária de R$ 8 milhões. Pena prevista superior a 20 anos. Prisão preventiva já decretada.",
    strategy:
      "Perícia contábil forense demonstrando que movimentações eram lícitas. Demonstração de que cliente era vítima de subordinados. Nulidade da quebra de sigilo bancário.",
    result: "Absolvição sumária por falta de provas. Dano moral reconhecido pela prisão indevida.",
    verdict: "ABSOLVIDO + INDENIZAÇÃO",
    verdictColor: "#25d366",
  },
];

export default function CasosSection() {
  const [activeCase, setActiveCase] = useState(0);
  const caso = cases[activeCase];
  const Icon = caso.icon;

  return (
    <section id="casos" style={{ background: "var(--black-800)", padding: "6rem 1.5rem" }}>
      <div className="container-law">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span className="section-label">Resultados Reais</span>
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
            Casos de Sucesso
          </h2>
          <p style={{ color: "var(--neutral-400)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Cada caso é único. Cada vitória foi conquistada com estratégia, dedicação e profundo conhecimento jurídico.
          </p>
          <p style={{ color: "var(--neutral-500)", fontSize: "0.75rem", marginTop: "0.5rem", fontStyle: "italic" }}>
            * Casos fictícios para fins ilustrativos. Preservação do sigilo profissional.
          </p>
        </div>

        {/* Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {/* Tabs laterais */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {cases.map((c, i) => {
              const CIcon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCase(i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "1rem 1.25rem",
                    background: activeCase === i ? "rgba(249,197,64,0.08)" : "var(--black-700)",
                    border: `1px solid ${activeCase === i ? "var(--border-strong)" : "var(--border-subtle)"}`,
                    borderRadius: "var(--radius-md)",
                    cursor: "pointer",
                    transition: "var(--transition-base)",
                    textAlign: "left",
                    width: "100%",
                  }}
                >
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: "var(--radius-sm)",
                    background: activeCase === i ? "rgba(249,197,64,0.15)" : "rgba(255,255,255,0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <CIcon size={18} color={activeCase === i ? "var(--gold-400)" : "var(--neutral-400)"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: activeCase === i ? "var(--gold-500)" : "var(--neutral-500)",
                      marginBottom: "0.125rem",
                    }}>
                      {c.year} · {c.category}
                    </div>
                    <div style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: activeCase === i ? "var(--neutral-100)" : "var(--neutral-400)",
                      lineHeight: 1.3,
                    }}>
                      {c.title}
                    </div>
                  </div>
                  {activeCase === i && (
                    <ChevronRight size={16} color="var(--gold-400)" style={{ flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Detalhe do caso */}
          <div
            className="card-glass"
            style={{ padding: "2.5rem", minHeight: "400px" }}
            key={activeCase}
          >
            {/* Header do caso */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "2rem", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <Icon size={16} color="var(--gold-400)" />
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold-500)" }}>
                    {caso.category} · {caso.year} · {caso.location}
                  </span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 700, color: "var(--neutral-100)", lineHeight: 1.2 }}>
                  {caso.title}
                </h3>
              </div>
              <div style={{
                padding: "0.5rem 1rem",
                background: `${caso.verdictColor}15`,
                border: `1px solid ${caso.verdictColor}40`,
                borderRadius: "var(--radius-sm)",
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: caso.verdictColor,
                whiteSpace: "nowrap",
              }}>
                {caso.verdict}
              </div>
            </div>

            {/* Acusação */}
            <div style={{ marginBottom: "1.25rem", padding: "0.875rem 1rem", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--border-strong)" }}>
              <div style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.25rem" }}>Acusação</div>
              <div style={{ color: "var(--neutral-300)", fontSize: "0.9rem" }}>{caso.charge}</div>
            </div>

            {/* Situação */}
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.5rem" }}>A Situação</div>
              <p style={{ color: "var(--neutral-400)", lineHeight: 1.7, fontSize: "0.9375rem" }}>{caso.situation}</p>
            </div>

            {/* Estratégia */}
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.5rem" }}>Nossa Estratégia</div>
              <p style={{ color: "var(--neutral-400)", lineHeight: 1.7, fontSize: "0.9375rem" }}>{caso.strategy}</p>
            </div>

            {/* Resultado */}
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.75rem",
              padding: "1rem",
              background: `${caso.verdictColor}08`,
              borderRadius: "var(--radius-md)",
              border: `1px solid ${caso.verdictColor}25`,
            }}>
              <CheckCircle size={18} color={caso.verdictColor} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: caso.verdictColor, marginBottom: "0.25rem" }}>Resultado Final</div>
                <div style={{ color: "var(--neutral-200)", fontSize: "0.9375rem", lineHeight: 1.6 }}>{caso.result}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
