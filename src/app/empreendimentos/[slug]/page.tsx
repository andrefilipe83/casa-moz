export default async function EmpreendimentoDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Empreendimento: {slug}</h1>
    </main>
  );
}
