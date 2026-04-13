import { PropertyType } from "@/generated/prisma/client";

export const CITIES = [
  { name: "Maputo", slug: "maputo", province: "Maputo Cidade" },
  { name: "Matola", slug: "matola", province: "Maputo Província" },
  { name: "Boane", slug: "boane", province: "Maputo Província" },
  { name: "Marracuene", slug: "marracuene", province: "Maputo Província" },
  { name: "Magude", slug: "magude", province: "Maputo Província" },
  { name: "Manhiça", slug: "manhica", province: "Maputo Província" },
  { name: "Matutuíne", slug: "matutuine", province: "Maputo Província" },
  { name: "Moamba", slug: "moamba", province: "Maputo Província" },
  { name: "Namaacha", slug: "namaacha", province: "Maputo Província" },
] as const;

export const NEIGHBORHOODS: Record<string, { name: string; slug: string }[]> =
  {
    maputo: [
      { name: "Polana", slug: "polana" },
      { name: "Sommerschield", slug: "sommerschield" },
      { name: "Costa do Sol", slug: "costa-do-sol" },
      { name: "Triunfo Velho", slug: "triunfo-velho" },
      { name: "Coop", slug: "coop" },
      { name: "Alto Maé", slug: "alto-mae" },
      { name: "Malhangalene", slug: "malhangalene" },
      { name: "Maxaquene", slug: "maxaquene" },
      { name: "Mapulene", slug: "mapulene" },
    ],
    matola: [
      { name: "Matola Sede", slug: "matola-sede" },
      { name: "Machava", slug: "machava" },
      { name: "Matola Rio", slug: "matola-rio" },
    ],
  };

export const PROPERTY_TYPE_MAP: Record<string, PropertyType> = {
  apartamento: "APARTMENT",
  moradia: "HOUSE",
  vivenda: "VILLA",
  geminada: "TOWNHOUSE",
  terreno: "LAND",
  quinta: "FARM",
  escritorio: "OFFICE",
  loja: "SHOP",
  armazem: "WAREHOUSE",
  edificio: "BUILDING",
  comercial: "COMMERCIAL",
  dependencia: "OTHER",
  residencial: "HOUSE",
};

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  APARTMENT: "Apartamento",
  HOUSE: "Moradia",
  VILLA: "Vivenda",
  TOWNHOUSE: "Geminada",
  LAND: "Terreno",
  FARM: "Quinta",
  OFFICE: "Escritório",
  SHOP: "Loja",
  WAREHOUSE: "Armazém",
  BUILDING: "Edifício",
  COMMERCIAL: "Comercial",
  OTHER: "Outro",
};

export const PRICE_RANGES_MZN = [
  { label: "Até MT25.000", max: 2500000 },
  { label: "MT25.000 - MT50.000", min: 2500000, max: 5000000 },
  { label: "MT50.000 - MT100.000", min: 5000000, max: 10000000 },
  { label: "MT100.000 - MT200.000", min: 10000000, max: 20000000 },
  { label: "MT200.000+", min: 20000000 },
];

export const PRICE_RANGES_USD = [
  { label: "Até $500", max: 50000 },
  { label: "$500 - $1.000", min: 50000, max: 100000 },
  { label: "$1.000 - $2.500", min: 100000, max: 250000 },
  { label: "$2.500 - $5.000", min: 250000, max: 500000 },
  { label: "$5.000+", min: 500000 },
];
