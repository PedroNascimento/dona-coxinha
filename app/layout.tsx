import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dona Coxinha — Mini Coxinhas Artesanais",
  description:
    "Mini coxinhas artesanais em 4 sabores irresistíveis. Kits a partir de R$ 15,00. Peça pelo WhatsApp e retire no intervalo!",
  keywords: ["mini coxinha", "coxinha artesanal", "lanche escolar", "pedido whatsapp", "dona coxinha"],
  openGraph: {
    title: "Dona Coxinha — Mini Coxinhas Artesanais",
    description: "Mini coxinhas irresistíveis! Peça agora pelo WhatsApp.",
    images: [
      {
        url: "/images/banner-1.png",
        width: 1200,
        height: 630,
        alt: "Dona Coxinha — Cardápio Digital",
      },
    ],
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dona Coxinha",
    description: "Mini coxinhas irresistíveis! Peça agora.",
    images: ["/images/banner-1.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
