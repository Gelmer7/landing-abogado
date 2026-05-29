"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefone / WhatsApp",
    value: "(11) 99999-9999",
    href: "tel:+5511999999999",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@drrafaelmendonca.adv.br",
    href: "mailto:contato@drrafaelmendonca.adv.br",
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. Paulista, 1000 — Sala 1204\nBela Vista, São Paulo — SP",
    href: "#",
  },
  {
    icon: Clock,
    label: "Atendimento",
    value: "Seg–Sex: 8h às 19h\nUrgências: 24h / 7 dias",
    href: "#",
  },
];

export default function ContatoSection() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", assunto: "", mensagem: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <section id="contato" style={{ background: "var(--black-800)", padding: "6rem 1.5rem" }}>
      <div className="container-law">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span className="section-label">Fale Conosco</span>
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
            Entre em Contato
          </h2>
          <p style={{ color: "var(--neutral-400)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Consulta inicial gratuita. Atendimento presencial, por videochamada ou telefone.
            Resposta garantida em até 2 horas úteis.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
          {/* Informações de contato */}
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.375rem", fontWeight: 700, color: "var(--neutral-100)", marginBottom: "1.5rem" }}>
              Informações
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              {contactInfo.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    style={{ textDecoration: "none", display: "flex", gap: "1rem", alignItems: "flex-start" }}
                  >
                    <div style={{
                      width: 44,
                      height: 44,
                      background: "rgba(249,197,64,0.08)",
                      border: "1px solid var(--border-default)",
                      borderRadius: "var(--radius-sm)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "var(--transition-fast)",
                    }}>
                      <Icon size={18} color="var(--gold-400)" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.25rem" }}>
                        {c.label}
                      </div>
                      <div style={{ color: "var(--neutral-300)", fontSize: "0.9375rem", whiteSpace: "pre-line", lineHeight: 1.5 }}>
                        {c.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
              style={{ display: "inline-flex", width: "100%", justifyContent: "center", fontSize: "0.9375rem" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.49" />
              </svg>
              Falar no WhatsApp Agora
            </a>
          </div>

          {/* Formulário */}
          <div className="card-glass" style={{ padding: "2rem" }}>
            {sent ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: "1.5rem", textAlign: "center", padding: "2rem" }}>
                <div style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "rgba(37,211,102,0.1)",
                  border: "1px solid rgba(37,211,102,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <CheckCircle size={36} color="#25d366" />
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--neutral-100)", marginBottom: "0.5rem" }}>
                    Mensagem enviada!
                  </h3>
                  <p style={{ color: "var(--neutral-400)", lineHeight: 1.6 }}>
                    Em breve entraremos em contato. Para urgências, use o WhatsApp diretamente.
                  </p>
                </div>
                <button onClick={() => setSent(false)} className="btn-outline" style={{ fontSize: "0.875rem" }}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700, color: "var(--neutral-100)", marginBottom: "0.5rem" }}>
                  Consulta Gratuita
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.375rem" }}>
                      Nome *
                    </label>
                    <input
                      className="input-dark"
                      type="text"
                      name="nome"
                      placeholder="Seu nome completo"
                      value={form.nome}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.375rem" }}>
                      Telefone *
                    </label>
                    <input
                      className="input-dark"
                      type="tel"
                      name="telefone"
                      placeholder="(11) 99999-9999"
                      value={form.telefone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.375rem" }}>
                    E-mail
                  </label>
                  <input
                    className="input-dark"
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.375rem" }}>
                    Assunto *
                  </label>
                  <select
                    className="input-dark"
                    name="assunto"
                    value={form.assunto}
                    onChange={handleChange}
                    required
                    style={{ cursor: "pointer" }}
                  >
                    <option value="" disabled>Selecione a área</option>
                    <option value="tribunal-juri">Tribunal do Júri</option>
                    <option value="habeas-corpus">Habeas Corpus</option>
                    <option value="recurso">Recurso Criminal</option>
                    <option value="trafico">Tráfico / Entorpecentes</option>
                    <option value="financeiro">Crime Financeiro</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--neutral-500)", marginBottom: "0.375rem" }}>
                    Descreva brevemente o caso *
                  </label>
                  <textarea
                    className="input-dark"
                    name="mensagem"
                    rows={4}
                    placeholder="Descreva sua situação brevemente. Todas as informações são tratadas com absoluto sigilo..."
                    value={form.mensagem}
                    onChange={handleChange}
                    required
                    style={{ resize: "vertical", minHeight: "100px" }}
                  />
                </div>

                <p style={{ fontSize: "0.75rem", color: "var(--neutral-500)", lineHeight: 1.5 }}>
                  Todas as informações são protegidas pelo sigilo profissional. Seus dados jamais serão compartilhados.
                </p>

                <button
                  type="submit"
                  className="btn-gold"
                  disabled={loading}
                  style={{ justifyContent: "center", opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send size={16} />
                      Solicitar Consulta Gratuita
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
