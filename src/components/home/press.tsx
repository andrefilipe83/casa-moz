import Link from "next/link";

interface Quote {
  text: string;
  publication: string;
  context: string;
  href?: string;
}

const QUOTES: Quote[] = [
  {
    publication: "Forbes África Lusófona",
    context: "Lançamento, 2014",
    text:
      "Tech Africa lança oficialmente, em Moçambique, a plataforma imobiliária Casa Mozambique, focada em fazer a ponte entre compradores e vendedores. O objectivo é ser a nova referência no mercado moçambicano.",
  },
  {
    publication: "E&M · Economia & Mercado",
    context: "Análise de mercado",
    text:
      "Num mercado onde o comércio é baseado na confiança, a digitalização representa mais do que o uso da tecnologia nos processos. A segurança passa a ser crucial na hora de fechar negócios. É isto que a Casa Mozambique procura assegurar.",
  },
  {
    publication: "Online Marketplaces",
    context: "Cobertura internacional",
    text:
      "The online classifieds company Tech Africa has launched a new real estate vertical in Mozambique. Named Casa Mozambique, the new portal is aiming to become the market leader in the country.",
  },
];

export function PressSection() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-surface py-24 lg:py-32">
      {/* Decorative oversized opening quote */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-6 -top-10 select-none font-display text-[18rem] leading-none text-primary/[0.06] md:-left-12 md:-top-20 md:text-[26rem]"
        style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144' }}
      >
        “
      </span>

      <div className="relative mx-auto max-w-7xl px-5">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-secondary">
              Imprensa
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"SOFT" 70, "WONK" 1, "opsz" 144' }}
            >
              Casa Mozambique <em className="italic text-secondary">na imprensa</em>
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground">
              O que a imprensa tem escrito sobre nós desde 2014.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-10 bg-border-strong" />
            03 publicações
          </div>
        </header>

        <ul className="mt-16 grid gap-6 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <li
              key={q.publication}
              className={
                "group relative flex flex-col rounded-2xl border border-border bg-background p-8 transition-colors hover:border-secondary/40 lg:p-10 " +
                (i === 1 ? "lg:-translate-y-6" : "")
              }
            >
              <span
                aria-hidden
                className="font-display text-[5rem] leading-[0.7] tracking-tight text-secondary"
                style={{
                  fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144',
                }}
              >
                “
              </span>

              <blockquote className="mt-4 flex-1">
                <p
                  className="font-display text-[1.35rem] leading-[1.35] tracking-[-0.01em] text-foreground"
                  style={{
                    fontVariationSettings: '"SOFT" 30, "WONK" 0, "opsz" 36',
                  }}
                >
                  {q.text}
                </p>
              </blockquote>

              <footer className="mt-8 flex items-end justify-between border-t border-border pt-5">
                <div>
                  <cite className="block not-italic font-display text-base font-semibold leading-tight tracking-tight text-foreground">
                    {q.publication}
                  </cite>
                  <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {q.context}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-all group-hover:w-8"
                />
              </footer>
            </li>
          ))}
        </ul>

        <p className="mt-16 max-w-3xl text-[0.97rem] leading-relaxed text-muted-foreground">
          Mais de uma década a construir confiança no mercado imobiliário moçambicano,
          com cobertura editorial em meios nacionais e internacionais.{" "}
          <Link
            href="/sobre"
            className="text-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            Conheça a história da Casa Mozambique
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
