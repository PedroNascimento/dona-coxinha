import Image from "next/image";
import Link from "next/link";
import { type Flavor } from "@/data/flavors";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";

interface FlavorCardProps {
  flavor: Flavor;
  index: number;
}

export default function FlavorCard({ flavor, index }: FlavorCardProps) {
  // Alterna a imagem de fundo do card levemente para variedade visual
  const imageSrc = flavor.image;

  return (
    <article
      className="card"
      style={{ position: "relative", borderRadius: 8 }}
      id={`flavor-card-${flavor.id}`}
    >
      {/* Badge "Mais pedido" — posição absoluta no canto superior */}
      {flavor.badge && (
        <div
          style={{
            position: "absolute",
            top: "0.75rem",
            left: "0.75rem",
            zIndex: 2,
          }}
        >
          <span className="tag tag-featured">⭐ {flavor.badge}</span>
        </div>
      )}

      {/* Imagem do produto */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4 / 3",
          overflow: "hidden",
          backgroundColor: "#F5F4F1",
        }}
      >
        <Image
          src={imageSrc}
          alt={`Mini coxinha sabor ${flavor.name}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          style={{ objectFit: "cover" }}
          priority={index < 2}
        />
      </div>

      {/* Conteúdo */}
      <div style={{ padding: "1rem 1rem 1.125rem" }}>
        <h3
          style={{
            fontFamily: "'Codec Pro', sans-serif",
            fontWeight: 700,
            fontSize: "1rem",
            color: "#2D3748",
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            marginBottom: "0.3rem",
          }}
        >
          {flavor.name}
        </h3>
        <p
          style={{
            fontFamily: "'Codec Pro', sans-serif",
            fontWeight: 400,
            fontSize: "0.8125rem",
            color: "#718096",
            lineHeight: 1.5,
            marginBottom: "0.875rem",
          }}
        >
          {flavor.description}
        </p>

        {/* Preço + botão */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 400,
                fontSize: "0.6875rem",
                color: "#A0AEC0",
                marginBottom: "0.1rem",
              }}
            >
              A partir de
            </p>
            <p
              style={{
                fontFamily: "'Codec Pro', sans-serif",
                fontWeight: 800,
                fontSize: "1.25rem",
                color: "#0c953d",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              R$ 1,50
            </p>
          </div>

          <Link
            href={WHATSAPP_LINKS.generic}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.35rem",
              fontFamily: "'Codec Pro', sans-serif",
              fontWeight: 700,
              fontSize: "0.8125rem",
              backgroundColor: "#e60000",
              color: "#ffffff",
              textDecoration: "none",
              padding: "0.6rem 1rem",
              borderRadius: 6,
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "background-color 0.18s ease",
            }}
            aria-label={`Pedir coxinha sabor ${flavor.name}`}
          >
            <CartIcon />
            Adicionar
          </Link>
        </div>
      </div>
    </article>
  );
}

function CartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
