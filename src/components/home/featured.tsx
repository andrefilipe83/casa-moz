import Link from "next/link";
import type { PropertyCardData } from "@/types/property";
import { PropertyCard } from "@/components/properties/property-card";

interface FeaturedProps {
  properties: PropertyCardData[];
}

export function FeaturedSection({ properties }: FeaturedProps) {
  const hero = properties[0];
  const rest = properties.slice(1, 5);

  return (
    <section className="relative bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-primary">
              Em destaque
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"SOFT" 60, "WONK" 1, "opsz" 144' }}
            >
              Anúncios em <em className="italic text-primary">destaque</em>
            </h2>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground">
              Descubra aqui os anúncios em destaque na Casa Mozambique.
            </p>
          </div>
          <Link
            href="/imoveis?destaque=1"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border-strong px-5 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background lg:self-end"
          >
            Ver todos os destaques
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
          <EmptyState />
        ) : (
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            {hero ? (
              <div className="lg:col-span-7 lg:row-span-2">
                <PropertyCard property={hero} variant="editorial" priority />
              </div>
            ) : null}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5">
              {rest.map((p, i) => (
                <div key={p.id} className={i === 0 ? "sm:col-span-2" : ""}>
                  <PropertyCard property={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="mt-16 rounded-[1.5rem] border border-dashed border-border-strong/60 bg-surface px-6 py-24 text-center">
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Em curadoria
      </p>
      <p className="mx-auto mt-4 max-w-md font-display text-2xl leading-tight text-foreground">
        A nova edição chega em breve. Entretanto, explore todos os imóveis
        ativos.
      </p>
      <Link
        href="/imoveis"
        className="mt-6 inline-flex rounded-full bg-foreground px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-background hover:bg-primary"
      >
        Ver imóveis
      </Link>
    </div>
  );
}
