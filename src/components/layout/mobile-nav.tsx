"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/navigation";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center text-foreground md:hidden"
        aria-label="Abrir menu"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 7h16M4 17h16"
          />
        </svg>
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden
          />
          <nav className="fixed top-0 right-0 flex h-full w-[88vw] max-w-sm flex-col bg-background shadow-[0_40px_80px_-20px_rgba(27,24,22,0.4)]">
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <Image
                src="/casa-mozambique-logo.png"
                alt="Casa Mozambique"
                width={200}
                height={79}
                className="h-8 w-auto invert"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="-mr-2 p-2 text-muted-foreground hover:text-foreground"
                aria-label="Fechar menu"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto px-6 py-8">
              {mainNav.map((item, idx) => (
                <li
                  key={item.href}
                  className="border-b border-border/70 last:border-none"
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline justify-between py-5 text-foreground"
                  >
                    <span className="font-display text-2xl tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-border px-6 py-6">
              <Link
                href="/criar-anuncio"
                onClick={() => setIsOpen(false)}
                className="block rounded-full bg-foreground px-5 py-3.5 text-center text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-background"
              >
                Inserir imóvel
              </Link>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block rounded-full border border-border-strong px-5 py-3.5 text-center text-[0.78rem] font-medium uppercase tracking-[0.16em] text-foreground"
              >
                Entrar
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
