export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Imóveis", href: "/imoveis" },
  { label: "Agências", href: "/agencias" },
  { label: "Empreendimentos", href: "/empreendimentos" },
  { label: "Sobre", href: "/sobre" },
  { label: "FAQ", href: "/faq" },
  { label: "Contactos", href: "/contactos" },
];

export const footerNav = {
  descobrir: [
    { label: "Maputo (Cidade)", href: "/imoveis/maputo" },
    { label: "Cidade da Matola", href: "/imoveis/matola" },
    { label: "Boane", href: "/imoveis/boane" },
    { label: "Marracuene", href: "/imoveis/marracuene" },
    { label: "Polana", href: "/imoveis/maputo/polana" },
    { label: "Sommerschield", href: "/imoveis/maputo/sommerschield" },
    { label: "Costa do Sol", href: "/imoveis/maputo/costa-do-sol" },
  ],
  residencial: [
    { label: "Apartamento", href: "/imoveis/tipo/apartamento" },
    { label: "Moradia", href: "/imoveis/tipo/moradia" },
    { label: "Vivenda", href: "/imoveis/tipo/vivenda" },
    { label: "Geminada", href: "/imoveis/tipo/geminada" },
    { label: "Quinta", href: "/imoveis/tipo/quinta" },
    { label: "Terreno", href: "/imoveis/tipo/terreno" },
  ],
  comercial: [
    { label: "Escritório", href: "/imoveis/tipo/escritorio" },
    { label: "Loja", href: "/imoveis/tipo/loja" },
    { label: "Armazém", href: "/imoveis/tipo/armazem" },
    { label: "Edifício", href: "/imoveis/tipo/edificio" },
  ],
  sobre: [
    { label: "Sobre Nós", href: "/sobre" },
    { label: "FAQ", href: "/faq" },
    { label: "Contactos", href: "/contactos" },
    { label: "Termos e Condições", href: "/termos" },
  ],
} as const;
