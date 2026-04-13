import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-24 lg:py-32">
      {/* Warm atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          backgroundImage:
            "radial-gradient(at 15% 20%, rgba(200,154,69,0.28) 0px, transparent 55%), radial-gradient(at 85% 80%, rgba(179,74,42,0.22) 0px, transparent 55%)",
        }}
        aria-hidden
      />
      {/* Decorative oversized ampersand */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none font-display text-[28rem] leading-[0.7] italic text-primary/[0.06] md:-right-12 md:text-[40rem]"
        style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144' }}
      >
        &
      </span>
      {/* Top hairline accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          backgroundImage:
            "linear-gradient(to right, transparent, var(--accent) 30%, var(--primary) 50%, var(--secondary) 70%, transparent)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-24">
          <div>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-primary">
              Inserir imóvel
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.04em] text-foreground"
              style={{ fontVariationSettings: '"SOFT" 90, "WONK" 1, "opsz" 144' }}
            >
              Quer anunciar o seu{" "}
              <em className="italic text-primary">imóvel</em>?
            </h2>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted-foreground">
              Publique o seu anúncio gratuitamente e alcance milhares de
              compradores e arrendatários em todo o país. Para máxima
              visibilidade, escolha um plano Premium com fotografia profissional
              e destaque na homepage.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/criar-anuncio"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.18em] text-background transition-colors hover:bg-primary"
              >
                Inserir imóvel grátis
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
              <Link
                href="/planos"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/60 px-6 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                Ver planos Premium
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-border pt-10 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            {[
              { k: "0 MT", v: "para começar" },
              { k: "48h", v: "ativação média" },
              { k: "5×", v: "mais contactos com Premium" },
            ].map((item) => (
              <div key={item.k}>
                <dt
                  className="font-display text-4xl leading-none tracking-[-0.02em] text-primary lg:text-5xl"
                  style={{
                    fontVariationSettings: '"SOFT" 80, "WONK" 1, "opsz" 144',
                  }}
                >
                  {item.k}
                </dt>
                <dd className="mt-3 text-[0.78rem] uppercase tracking-[0.16em] text-muted-foreground">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
