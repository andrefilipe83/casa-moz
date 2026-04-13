import { notFound } from "next/navigation";

/**
 * This route handles both:
 * - /imoveis/[city-slug] — city listing page
 * - /imoveis/[property-slug] — property detail page
 *
 * The distinction is made by checking if the slug matches a city first.
 * TODO: Implement actual DB lookups when database is connected.
 */
export default async function ImovelOuCidadePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // TODO: Check if slug is a city first, then a property
  // const city = await prisma.city.findUnique({ where: { slug } });
  // if (city) return <CityListingPage city={city} />;
  // const property = await prisma.property.findUnique({ where: { slug } });
  // if (property) return <PropertyDetailPage property={property} />;
  // notFound();

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">{slug}</h1>
      <p className="mt-2 text-muted-foreground">
        Página de imóvel ou cidade (a implementar)
      </p>
    </main>
  );
}
