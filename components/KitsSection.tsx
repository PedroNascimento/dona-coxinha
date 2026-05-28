import { kits } from "@/data/kits";
import KitCard from "./KitCard";

export default function KitsSection() {
  return (
    <section
      id="kits"
      style={{
        backgroundColor: "#FFFFFF",
        padding: "5rem 0",
        borderTop: "1px solid #E8E6E1",
      }}
    >
      {/* Container ampliado de 1200px para 1280px em telas largas para acomodar cards maiores */}
      <div
        className="container-page"
        style={{
          maxWidth: "1280px",
        }}
      >
        {/* Cabeçalho da seção */}
        <div
          style={{
            marginBottom: "3.5rem",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#0c953d",
              marginBottom: "0.5rem",
            }}
          >
            Kits &amp; Preços
          </p>
          <h2
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2rem, 5vw, 2.75rem)",
              color: "#2D3748",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Nossos Combos
          </h2>
          <p
            style={{
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 400,
              fontSize: "1.0625rem",
              color: "#718096",
              marginTop: "0.5rem",
              maxWidth: "600px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Escolha o tamanho perfeito para a sua fome. Quanto maior o combo, maior a economia por coxinha! 🤩
          </p>
        </div>

        {/* Grid de kits com espaçamento e proporção majestosos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1.75rem",
          }}
          className="kits-grid"
        >
          {kits.map((kit) => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .kits-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
