import Link from "next/link";
import Image from "next/image";
import type { PropertyCardData } from "@/types/property";
import { formatPrice, cn } from "@/lib/utils";
import { PROPERTY_TYPE_LABELS } from "@/config/locations";

interface PropertyCardProps {
  property: PropertyCardData;
  variant?: "default" | "editorial" | "compact";
  priority?: boolean;
}

const statusCopy: Record<string, string> = {
  SALE: "Venda",
  RENT: "Arrendamento",
};

export function PropertyCard({
  property,
  variant = "default",
  priority = false,
}: PropertyCardProps) {
  const href = `/imoveis/${property.slug}`;
  const price = formatPrice(Number(property.price), property.currency);
  const status = statusCopy[property.status] ?? property.status;
  const typeLabel =
    PROPERTY_TYPE_LABELS[property.type as keyof typeof PROPERTY_TYPE_LABELS] ??
    property.type;
  const location = property.neighborhood
    ? `${property.neighborhood.name}, ${property.city.name}`
    : property.city.name;

  if (variant === "editorial") {
    return (
      <Link
        href={href}
        className="group relative block overflow-hidden rounded-[1.25rem] bg-surface-raised lift"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={property.featuredImage || "/placeholder-property.jpg"}
            alt={property.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-transparent" />

          <div className="absolute top-5 left-5 flex gap-2">
            <Badge tone={property.status === "RENT" ? "secondary" : "primary"}>
              {status}
            </Badge>
            {property.tier === "PREMIUM" || property.isFeatured ? (
              <Badge tone="accent">Premium</Badge>
            ) : null}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-background/70">
              {typeLabel} · {location}
            </p>
            <h3
              className="mt-2 font-display text-[1.75rem] leading-[1.05] tracking-[-0.02em]"
              style={{ fontVariationSettings: '"SOFT" 60, "WONK" 0, "opsz" 96' }}
            >
              {property.title}
            </h3>
            <div className="mt-4 flex items-end justify-between">
              <p className="text-xl font-semibold">{price}</p>
              <Specs
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                area={property.area}
                tone="light"
              />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="group flex gap-4 rounded-xl p-2 transition-colors hover:bg-muted/60"
      >
        <div className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Image
            src={property.featuredImage || "/placeholder-property.jpg"}
            alt={property.title}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {typeLabel} · {location}
          </p>
          <h4 className="mt-1 truncate font-display text-lg leading-tight">
            {property.title}
          </h4>
          <p className="mt-1 text-sm font-semibold text-primary">{price}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-surface-raised lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.featuredImage || "/placeholder-property.jpg"}
          alt={property.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge tone={property.status === "RENT" ? "secondary" : "primary"}>
            {status}
          </Badge>
          {property.isFeatured ? <Badge tone="accent">Destaque</Badge> : null}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {typeLabel} · {location}
        </p>
        <h3
          className="line-clamp-2 font-display text-[1.35rem] leading-[1.15] tracking-[-0.02em] text-foreground"
          style={{ fontVariationSettings: '"SOFT" 50, "WONK" 0, "opsz" 72' }}
        >
          {property.title}
        </h3>

        <div className="mt-1 flex items-end justify-between border-t border-border/80 pt-3">
          <p className="text-lg font-semibold text-primary">{price}</p>
          <Specs
            bedrooms={property.bedrooms}
            bathrooms={property.bathrooms}
            area={property.area}
          />
        </div>
      </div>
    </Link>
  );
}

function Badge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "primary" | "secondary" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
        tone === "primary" && "bg-primary text-primary-foreground",
        tone === "secondary" && "bg-secondary text-secondary-foreground",
        tone === "accent" && "bg-accent text-accent-foreground"
      )}
    >
      {children}
    </span>
  );
}

function Specs({
  bedrooms,
  bathrooms,
  area,
  tone = "dark",
}: {
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  tone?: "dark" | "light";
}) {
  const items: Array<{ label: string; value: string }> = [];
  if (bedrooms != null) items.push({ label: "Qto", value: String(bedrooms) });
  if (bathrooms != null) items.push({ label: "WC", value: String(bathrooms) });
  if (area != null) items.push({ label: "m²", value: String(area) });
  if (items.length === 0) return null;

  return (
    <ul
      className={cn(
        "flex items-center gap-3 text-[0.72rem] tabular-nums",
        tone === "light" ? "text-background/80" : "text-muted-foreground"
      )}
    >
      {items.map((item) => (
        <li key={item.label} className="flex items-baseline gap-1">
          <span className="font-semibold text-[0.95rem] tracking-tight">
            {item.value}
          </span>
          <span className="uppercase tracking-[0.12em] opacity-70">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
