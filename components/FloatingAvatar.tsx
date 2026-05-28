"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function FloatingAvatar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Só exibe o avatar fixo após o usuário rolar 200px para evitar cobrir a primeira seção (Hero)
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "1.25rem",
        zIndex: 45,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        pointerEvents: "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.8)",
        transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className="hidden sm:flex" // Oculto em telas muito pequenas (mobile vertical) para não atrapalhar a leitura, visível no resto
    >
      {/* Balão de Fala Divertido */}
      <div
        style={{
          backgroundColor: "#ffca2a",
          color: "#1A202C",
          fontFamily: "'Codec Pro', sans-serif",
          fontWeight: 800,
          fontSize: "0.75rem",
          padding: "0.4rem 0.75rem",
          borderRadius: "12px",
          borderBottomLeftRadius: "2px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          marginBottom: "0.5rem",
          pointerEvents: "auto",
          animation: "float-balloon 3s ease-in-out infinite",
        }}
      >
        Coxinhas quentinhas! 🔥
      </div>

      {/* Avatar da Personagem em tamanho maior e travada */}
      <div
        style={{
          width: "120px",
          height: "120px",
          position: "relative",
          pointerEvents: "auto",
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))",
          animation: "float-character 4s ease-in-out infinite",
        }}
      >
        <Image
          src="/images/avatar.png"
          alt="Dona Coxinha Personagem"
          fill
          style={{ objectFit: "contain" }}
          sizes="120px"
        />
      </div>

      <style>{`
        @keyframes float-balloon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes float-character {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}
