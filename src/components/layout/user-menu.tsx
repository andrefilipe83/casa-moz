"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export function UserMenu() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  if (status === "loading") {
    return <div className="h-9 w-24 animate-pulse rounded-lg bg-gray-100" />;
  }

  if (!session?.user) {
    return (
      <>
        <Link
          href="/login"
          className="text-[0.82rem] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Entrar
        </Link>
        <Link
          href="/criar-anuncio"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-5 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-background transition-colors hover:bg-primary"
        >
          <span className="relative z-10">Inserir imóvel</span>
          <span
            aria-hidden
            className="relative z-10 inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:translate-x-1"
          />
        </Link>
      </>
    );
  }

  const initial =
    session.user.name?.[0]?.toUpperCase() ||
    session.user.email?.[0]?.toUpperCase() ||
    "?";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          {initial}
        </span>
        <span className="hidden lg:inline">{session.user.name || "Conta"}</span>
      </button>

      {isOpen ? (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
            aria-hidden
          />
          <div
            role="menu"
            className="absolute right-0 z-40 mt-2 w-56 rounded-xl border border-border bg-white py-2 shadow-lg"
          >
            <div className="border-b border-border px-4 py-2 text-xs text-gray-500">
              {session.user.email}
            </div>
            <Link
              href="/painel"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Painel
            </Link>
            <Link
              href="/painel/meus-imoveis"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Meus Imóveis
            </Link>
            <Link
              href="/painel/favoritos"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Favoritos
            </Link>
            <Link
              href="/painel/perfil"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Perfil
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="block w-full border-t border-border px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
            >
              Terminar Sessão
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}
