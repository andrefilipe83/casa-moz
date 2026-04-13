import Link from "next/link";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            Casa Mozambique
          </Link>
        </div>
        <div className="rounded-2xl bg-white p-8 shadow-sm">{children}</div>
      </div>
    </main>
  );
}
