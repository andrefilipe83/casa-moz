import Link from "next/link";
import Image from "next/image";
import { mainNav } from "@/config/navigation";
import { MobileNav } from "./mobile-nav";
import { UserMenu } from "./user-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-[color:var(--background)]/85 backdrop-blur-md supports-[backdrop-filter]:bg-[color:var(--background)]/70">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Casa Mozambique — início"
        >
          <Image
            src="/casa-mozambique-logo.png"
            alt="Casa Mozambique"
            width={200}
            height={79}
            priority
            className="h-9 w-auto invert transition-opacity group-hover:opacity-80"
          />
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative px-3 py-2 text-[0.82rem] font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <UserMenu />
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
