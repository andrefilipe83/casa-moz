import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.casamozambique.co.mz",
      },
      {
        protocol: "https",
        hostname: "casamozambique.co.mz",
      },
    ],
  },
  async redirects() {
    return [
      // Agência singular → plural
      { source: "/agencia/:slug", destination: "/agencias/:slug", permanent: true },
      { source: "/agencia", destination: "/agencias", permanent: true },

      // Páginas estáticas renomeadas
      { source: "/sobre-nos", destination: "/sobre", permanent: true },

      // Taxonomias WP → query params
      { source: "/tipo-imoveis/apartamento", destination: "/imoveis?tipo=apartamento", permanent: true },
      { source: "/tipo-imoveis/moradia", destination: "/imoveis?tipo=moradia", permanent: true },
      { source: "/tipo-imoveis/vivenda", destination: "/imoveis?tipo=vivenda", permanent: true },
      { source: "/tipo-imoveis/geminada", destination: "/imoveis?tipo=geminada", permanent: true },
      { source: "/tipo-imoveis/terreno", destination: "/imoveis?tipo=terreno", permanent: true },
      { source: "/tipo-imoveis/quinta", destination: "/imoveis?tipo=quinta", permanent: true },
      { source: "/tipo-imoveis/escritorio", destination: "/imoveis?tipo=escritorio", permanent: true },
      { source: "/tipo-imoveis/loja", destination: "/imoveis?tipo=loja", permanent: true },
      { source: "/tipo-imoveis/armazem", destination: "/imoveis?tipo=armazem", permanent: true },
      { source: "/tipo-imoveis/edificio", destination: "/imoveis?tipo=edificio", permanent: true },
      { source: "/tipo-imoveis/comercial", destination: "/imoveis?tipo=comercial", permanent: true },
      { source: "/tipo-imoveis/residencial", destination: "/imoveis?tipo=residencial", permanent: true },
      { source: "/tipo-imoveis/:path*", destination: "/imoveis", permanent: true },

      // Estados
      { source: "/estado/arrendar", destination: "/imoveis?estado=arrendar", permanent: true },
      { source: "/estado/vender", destination: "/imoveis?estado=vender", permanent: true },

      // Cidades
      { source: "/cidade/maputo-cidade", destination: "/imoveis/maputo", permanent: true },
      { source: "/cidade/cidade-matola", destination: "/imoveis/matola", permanent: true },
      { source: "/cidade/boane", destination: "/imoveis/boane", permanent: true },
      { source: "/cidade/marracuene", destination: "/imoveis/marracuene", permanent: true },
      { source: "/cidade/magude", destination: "/imoveis/magude", permanent: true },
      { source: "/cidade/manhica", destination: "/imoveis/manhica", permanent: true },
      { source: "/cidade/matutuine", destination: "/imoveis/matutuine", permanent: true },
      { source: "/cidade/moamba", destination: "/imoveis/moamba", permanent: true },
      { source: "/cidade/namaacha", destination: "/imoveis/namaacha", permanent: true },
      { source: "/cidade/:slug", destination: "/imoveis/:slug", permanent: true },

      // Bairros
      { source: "/bairro/:slug", destination: "/imoveis?bairro=:slug", permanent: true },

      // Labels
      { source: "/label/:slug", destination: "/imoveis", permanent: true },

      // Agentes
      { source: "/agente/:slug", destination: "/agencias", permanent: true },

      // WP pages
      { source: "/favorite-properties", destination: "/painel/favoritos", permanent: true },

      // WP admin e feeds
      { source: "/wp-admin/:path*", destination: "/404", permanent: true },
      { source: "/wp-login.php", destination: "/login", permanent: true },
      { source: "/feed/:path*", destination: "/", permanent: true },
      { source: "/wp-json/:path*", destination: "/404", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
