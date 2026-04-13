const REASONS = [
  {
    title: "Perfeito para profissionais do sector",
    body: "Desenhado para agências e consultores imobiliários. Painel dedicado, gestão de portefólio, métricas de desempenho e canais diretos com clientes potenciais.",
  },
  {
    title: "Foco em resultados",
    body: "Cada anúncio é otimizado para conversão. Pesquisa rápida, fotos em alta qualidade, contacto via WhatsApp e ligação direta ao anunciante — sem fricção.",
  },
  {
    title: "Fácil de utilizar",
    body: "Inserir, gerir e destacar imóveis em poucos passos. Interface clara, processo de publicação simples e suporte em português para anunciantes em todo o país.",
  },
];

export function ReasonsSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <header className="max-w-3xl">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-primary">
            Anunciar
          </p>
          <h2
            className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1] tracking-[-0.03em]"
            style={{ fontVariationSettings: '"SOFT" 70, "WONK" 1, "opsz" 144' }}
          >
            Motivos para anunciar na{" "}
            <em className="italic text-primary">Casa Mozambique</em>.
          </h2>
        </header>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REASONS.map((r) => (
            <article
              key={r.title}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface p-8 transition-colors hover:border-primary/40 hover:bg-surface-raised"
            >
              <span
                className="font-display text-5xl leading-none tracking-tight text-primary/30 transition-colors group-hover:text-primary"
                style={{
                  fontVariationSettings: '"SOFT" 80, "WONK" 0, "opsz" 144',
                }}
                aria-hidden
              >
                +
              </span>
              <h3
                className="mt-6 font-display text-2xl leading-tight tracking-tight text-foreground"
                style={{
                  fontVariationSettings: '"SOFT" 50, "WONK" 0, "opsz" 72',
                }}
              >
                {r.title}
              </h3>
              <p className="mt-4 text-[0.97rem] leading-relaxed text-muted-foreground">
                {r.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
