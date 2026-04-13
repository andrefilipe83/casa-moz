import Link from "next/link";

interface Category {
  label: string;
  slug: string;
  count: number;
  image: string;
}

const DEFAULTS: Category[] = [
  {
    label: "Moradia",
    slug: "moradia",
    count: 563,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&q=80",
  },
  {
    label: "Apartamento",
    slug: "apartamento",
    count: 1419,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80",
  },
  {
    label: "Escritório",
    slug: "escritorio",
    count: 22,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
  },
  {
    label: "Loja",
    slug: "loja",
    count: 35,
    image:
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=900&q=80",
  },
];

export function CategoriesSection({
  categories = DEFAULTS,
}: {
  categories?: Category[];
}) {
  return (
    <section className="border-y border-border bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-secondary">
              Por tipologia
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"SOFT" 50, "WONK" 0, "opsz" 96' }}
            >
              <em className="italic text-secondary">Residencial.</em>
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground">
              Procura um apartamento, moradia ou villa para comprar ou arrendar? É aqui.
            </p>
          </div>
          <Link
            href="/imoveis"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border-strong px-5 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background md:self-end"
          >
            Ver todos os imóveis
            <svg
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </header>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/imoveis/tipo/${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-foreground lift"
            >
              <div
                className="absolute inset-0 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                style={{
                  backgroundImage: `url('${cat.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                aria-hidden
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/30 to-transparent" />

              <div className="relative flex h-full flex-col justify-end p-6 text-background">
                <h3
                  className="font-display text-[2.25rem] leading-none tracking-[-0.02em]"
                  style={{
                    fontVariationSettings: '"SOFT" 60, "WONK" 0, "opsz" 96',
                  }}
                >
                  {cat.label}
                </h3>
                <div className="mt-3 flex items-end justify-between border-t border-background/25 pt-3 text-[0.78rem]">
                  <span className="uppercase tracking-[0.18em] text-background/75">
                    {cat.count.toLocaleString("pt-PT")}{" "}
                    {cat.count === 1 ? "imóvel" : "imóveis"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-accent transition-transform group-hover:translate-x-1">
                    Ver
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
