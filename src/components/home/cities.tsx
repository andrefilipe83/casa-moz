import Link from "next/link";

interface CityCard {
  name: string;
  slug: string;
  province: string;
  count: number;
  blurb: string;
  image: string;
}

const DEFAULT_CITIES: CityCard[] = [
  {
    name: "Maputo",
    slug: "maputo",
    province: "Maputo Cidade",
    count: 493,
    blurb: "Capital à beira-mar. Polana, Sommerschield, Costa do Sol.",
    image:
      "https://images.unsplash.com/photo-1589394909730-d1fc5cba9c05?w=1400&q=80",
  },
  {
    name: "Polana",
    slug: "maputo/polana",
    province: "Maputo Cidade",
    count: 351,
    blurb: "Bairro nobre, embaixadas e arquitetura modernista.",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1400&q=80",
  },
  {
    name: "Costa do Sol",
    slug: "maputo/costa-do-sol",
    province: "Maputo Cidade",
    count: 97,
    blurb: "Frente de mar e nova zona residencial.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=80",
  },
  {
    name: "Mapulene",
    slug: "maputo/mapulene",
    province: "Maputo Cidade",
    count: 12,
    blurb: "Bairro tranquilo a sul.",
    image:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1400&q=80",
  },
];

export function CitiesSection({
  cities = DEFAULT_CITIES,
}: {
  cities?: CityCard[];
}) {
  return (
    <section className="relative overflow-hidden bg-foreground py-24 text-background lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(at 80% 10%, rgba(200,154,69,0.35) 0px, transparent 45%), radial-gradient(at 10% 90%, rgba(14,93,93,0.5) 0px, transparent 50%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
              Por cidade
            </p>
            <h2
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.03em]"
              style={{ fontVariationSettings: '"SOFT" 70, "WONK" 1, "opsz" 144' }}
            >
              Descubra estas <em className="italic text-accent">cidades</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-background/75">
            Em Casa Mozambique encontra anúncios imobiliários de diversas regiões
            de Moçambique.
          </p>
        </header>

        <div className="mt-14 grid gap-6 md:grid-cols-6 md:grid-rows-2">
          {cities.map((city, idx) => (
            <Link
              key={city.slug}
              href={`/imoveis/${city.slug}`}
              className={
                idx === 0
                  ? "group relative overflow-hidden rounded-[1.5rem] bg-surface/10 md:col-span-4 md:row-span-2 aspect-[4/3] md:aspect-auto"
                  : idx === 1
                    ? "group relative overflow-hidden rounded-[1.5rem] bg-surface/10 md:col-span-2 aspect-[4/3] md:aspect-auto"
                    : "group relative overflow-hidden rounded-[1.5rem] bg-surface/10 md:col-span-1 aspect-[4/3] md:aspect-auto"
              }
              style={{
                backgroundImage: `url('${city.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-foreground/10 transition-opacity duration-500 group-hover:from-primary/95 group-hover:via-primary/50" />

              <div className="relative flex h-full min-h-[280px] flex-col justify-between p-6 lg:p-8">
                <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.2em] text-background/80">
                  <span>{city.province}</span>
                  <span>{city.count.toLocaleString("pt-PT")} imóveis</span>
                </div>

                <div>
                  <h3
                    className="font-display leading-[0.9] tracking-[-0.04em]"
                    style={{
                      fontVariationSettings:
                        '"SOFT" 80, "WONK" 1, "opsz" 144',
                      fontSize:
                        idx === 0
                          ? "clamp(3.5rem, 8vw, 7rem)"
                          : "clamp(2rem, 4vw, 3.5rem)",
                    }}
                  >
                    {city.name}
                  </h3>
                  {idx <= 1 ? (
                    <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-background/85">
                      {city.blurb}
                    </p>
                  ) : null}
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-accent">
                    Explorar
                    <span className="h-px w-6 bg-accent transition-all group-hover:w-10" />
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
