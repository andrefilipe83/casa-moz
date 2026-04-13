"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CITIES, PROPERTY_TYPE_LABELS } from "@/config/locations";
import { cn } from "@/lib/utils";

type Mode = "arrendar" | "comprar";

const TYPE_OPTIONS = [
  { value: "", label: "Todos os tipos" },
  { value: "apartamento", label: PROPERTY_TYPE_LABELS.APARTMENT },
  { value: "moradia", label: PROPERTY_TYPE_LABELS.HOUSE },
  { value: "vivenda", label: PROPERTY_TYPE_LABELS.VILLA },
  { value: "terreno", label: PROPERTY_TYPE_LABELS.LAND },
  { value: "escritorio", label: PROPERTY_TYPE_LABELS.OFFICE },
];

export function Hero() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("arrendar");
  const [city, setCity] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [query, setQuery] = useState<string>("");
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("status", mode === "arrendar" ? "RENT" : "SALE");
    if (type) params.set("type", type);
    if (city) params.set("cidade", city);
    if (query) params.set("q", query);
    start(() => router.push(`/imoveis?${params.toString()}`));
  }

  return (
    <section className="relative isolate overflow-hidden texture-grain mesh-sunset">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-20 right-[-10%] h-[520px] w-[520px] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[600px] w-[600px] rounded-full bg-secondary/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-32 lg:pt-24">
        <div className="flex flex-col justify-center">
          <div className="rise rise-1 flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-8 bg-border-strong" />
            Portal imobiliário · Moçambique
          </div>

          <h1 className="rise rise-2 mt-7 font-display text-[clamp(3rem,7.5vw,6.25rem)] leading-[0.9] tracking-[-0.04em] text-foreground">
            Descubra a sua{" "}
            <span
              className="italic text-primary"
              style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144' }}
            >
              casa
            </span>{" "}
            em Moçambique.
          </h1>

          <p className="rise rise-3 mt-8 max-w-[48ch] text-[1.05rem] leading-relaxed text-muted-foreground">
            Encontre o seu novo imóvel no maior portal imobiliário de Moçambique.
            Apartamentos, moradias, vivendas e terrenos para arrendar ou comprar,
            com anúncios verificados.
          </p>

          <form
            onSubmit={submit}
            className="rise rise-4 relative mt-10 overflow-hidden rounded-[1.5rem] border border-border-strong/40 bg-surface-raised/95 shadow-[0_40px_80px_-40px_rgba(27,24,22,0.3)] backdrop-blur"
          >
            <div className="flex border-b border-border">
              {(["arrendar", "comprar"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "relative flex-1 px-6 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors",
                    mode === m
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {m === "arrendar" ? "Arrendar" : "Comprar"}
                  {mode === m ? (
                    <span className="absolute inset-x-6 -bottom-px h-[2px] bg-primary" />
                  ) : null}
                </button>
              ))}
              <Link
                href="/empreendimentos"
                className="relative flex-1 px-6 py-4 text-center text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Novos
                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
              </Link>
            </div>

            <div className="grid gap-0 md:grid-cols-[1.3fr_1fr_1fr_auto]">
              <Field label="Pesquisar">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Polana, T3, piscina..."
                  className="w-full bg-transparent text-[0.95rem] text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                />
              </Field>
              <Field label="Cidade">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent text-[0.95rem] text-foreground focus:outline-none"
                >
                  <option value="">Todas</option>
                  {CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Tipo">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent text-[0.95rem] text-foreground focus:outline-none"
                >
                  {TYPE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="p-3 md:pl-0">
                <button
                  type="submit"
                  disabled={pending}
                  className="group relative flex h-full w-full items-center justify-center gap-2 overflow-hidden rounded-[1rem] bg-foreground px-7 py-4 text-[0.82rem] font-semibold uppercase tracking-[0.18em] text-background transition-colors hover:bg-primary disabled:opacity-70 md:min-h-[72px]"
                >
                  <span className="relative">
                    {pending ? "A procurar" : "Procurar"}
                  </span>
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
                </button>
              </div>
            </div>
          </form>

          <div className="rise rise-5 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-[0.8rem]">
            <Metric value="4.2K" label="Imóveis ativos" />
            <span className="h-6 w-px bg-border-strong/50" />
            <Metric value="180+" label="Agências parceiras" />
            <span className="h-6 w-px bg-border-strong/50" />
            <Metric value="12" label="Anos em Moçambique" />
          </div>
        </div>

        {/* Visual composition — right side */}
        <div className="relative hidden min-h-[560px] lg:block">
          <div className="rise rise-2 absolute right-0 top-2 h-[70%] w-[78%] overflow-hidden rounded-[1.5rem] bg-secondary">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'), linear-gradient(135deg,#0e5d5d,#1b1816)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
          <div className="rise rise-3 absolute -left-2 top-24 h-56 w-64 overflow-hidden rounded-[1.25rem] shadow-[0_40px_80px_-40px_rgba(27,24,22,0.5)]">
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80'), linear-gradient(135deg,#b34a2a,#8a3418)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>
          <div className="rise rise-4 absolute bottom-6 left-4 w-[320px] rounded-2xl border border-border bg-surface-raised p-5 shadow-[0_30px_60px_-30px_rgba(27,24,22,0.4)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Em destaque
              </span>
              <span className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                Polana · Maputo
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl leading-tight tracking-tight">
              Apartamento T3 com vista
            </h3>
            <div className="mt-3 flex items-end justify-between border-t border-border pt-3">
              <p className="text-lg font-semibold text-foreground">MT 180.000</p>
              <p className="text-[0.72rem] uppercase tracking-[0.14em] text-muted-foreground">
                /mês
              </p>
            </div>
          </div>
          <span
            className="absolute -right-8 bottom-14 font-display text-[11rem] leading-none text-foreground/[0.06] select-none"
            style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144' }}
            aria-hidden
          >
            CM
          </span>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="group block border-b border-border px-6 py-4 md:border-b-0 md:border-r last:md:border-r-0">
      <span className="mb-1 block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p
        className="font-display text-2xl leading-none tracking-tight text-foreground"
        style={{ fontVariationSettings: '"SOFT" 50, "WONK" 0, "opsz" 48' }}
      >
        {value}
      </p>
      <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
