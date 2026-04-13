import Link from "next/link";
import type { PropertyCardData } from "@/types/property";
import { PropertyCard } from "@/components/properties/property-card";

interface RecentProps {
  properties: PropertyCardData[];
}

export function RecentSection({ properties }: RecentProps) {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-primary">
              Recentes
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"SOFT" 60, "WONK" 1, "opsz" 144' }}
            >
              Anúncios <em className="italic text-primary">recentes</em>
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground">
              Veja aqui algumas das melhores oportunidades imobiliárias atualmente
              disponíveis em Moçambique.
            </p>
          </div>
          <Link
            href="/imoveis?sort=newest"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border-strong px-5 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background md:self-end"
          >
            Ver todos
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

        {properties.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-dashed border-border-strong/50 bg-surface px-6 py-20 text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Aguarde enquanto carregamos os imóveis
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Em breve, novos anúncios aparecerão aqui.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {properties.slice(0, 8).map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
