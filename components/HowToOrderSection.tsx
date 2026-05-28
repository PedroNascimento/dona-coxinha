import { QrCode, ShoppingBag, Clock, type LucideIcon } from "lucide-react";

interface Step {
  n: string;
  Icon: LucideIcon;
  title: string;
  desc: string;
}



const steps: Step[] = [
  { n: "01", Icon: QrCode,       title: "Acesse o cardápio",    desc: "Você está aqui! Veja os sabores e escolha seu kit favorito." },
  { n: "02", Icon: ShoppingBag,  title: "Escolha seu combo",    desc: "Kit Básico, Médio ou Família. Quanto mais, mais em conta!" },
  { n: "03", Icon: Clock,        title: "Retire no intervalo",  desc: "Envie uma mensagem e combinamos o horário pelo WhatsApp. Simples assim!" },
];

export default function HowToOrderSection() {
  return (
    <section
      id="como-pedir"
      style={{ backgroundColor: "#0c953d", padding: "5rem 0" }}
    >
      {/* Container ampliado para 1280px para dar ampla largura de leitura */}
      <div
        className="container-page"
        style={{
          maxWidth: "1280px",
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "'Codec Pro', sans-serif",
            fontWeight: 700,
            fontSize: "0.8125rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
            marginBottom: "0.5rem",
          }}
        >
          Como funciona
        </p>

        {/* Título */}
        <h2
          style={{
            fontFamily: "'Codec Pro', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 2.75rem)",
            color: "#FFFFFF",
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            marginBottom: "3.5rem",
          }}
        >
          Pedir é simples assim.
        </h2>

        {/* Grid de passos com excelente espaçamento e proporção */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1.75rem",
          }}
          className="steps-grid"
        >
          {steps.map((s) => {
            const Icon = s.Icon;
            return (
              <div
                key={s.n}
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "16px",
                  padding: "2.25rem 2rem",
                  transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease",
                  cursor: "default",
                }}
                className="step-card"
              >
                {/* Número + ícone */}
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                  {/* Número em círculo amarelo */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      backgroundColor: "#ffca2a",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                    aria-label={`Passo ${s.n}`}
                  >
                    <span
                      style={{
                        fontFamily: "'Codec Pro', sans-serif",
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: "#1A202C",
                        lineHeight: 1,
                      }}
                    >
                      {s.n}
                    </span>
                  </div>

                  {/* Ícone */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: "rgba(255,255,255,0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={22} strokeWidth={2} style={{ color: "rgba(255,255,255,0.95)" }} />
                  </div>
                </div>

                {/* Conteúdo do Texto */}
                <h3
                  style={{
                    fontFamily: "'Codec Pro', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.3125rem",
                    color: "#FFFFFF",
                    letterSpacing: "-0.01em",
                    marginBottom: "0.5rem",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Codec Pro', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.96875rem",
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .steps-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 2.25rem !important;
          }
          .step-card:hover {
            transform: translateY(-4px);
            background-color: rgba(255,255,255,0.12) !important;
            border-color: rgba(255,255,255,0.25) !important;
          }
        }
      `}</style>
    </section>
  );
}
