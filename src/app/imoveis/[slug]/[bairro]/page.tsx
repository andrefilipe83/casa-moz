export default async function BairroPage({
  params,
}: {
  params: Promise<{ slug: string; bairro: string }>;
}) {
  const { slug, bairro } = await params;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">
        Imóveis em {bairro}, {slug}
      </h1>
    </main>
  );
}
