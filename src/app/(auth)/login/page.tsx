import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms/login-form";
import { SocialAuthButtons } from "@/components/forms/social-auth-buttons";

export const metadata: Metadata = {
  title: "Iniciar Sessão",
  description: "Aceda à sua conta no portal Casa Mozambique.",
};

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold text-gray-900">Iniciar Sessão</h1>
      <p className="mb-6 text-sm text-gray-600">
        Bem-vindo de volta. Introduza os seus dados para aceder à sua conta.
      </p>

      <LoginForm />

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase text-gray-400">ou</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialAuthButtons />

      <p className="mt-6 text-center text-sm text-gray-600">
        Ainda não tem conta?{" "}
        <Link href="/registo" className="font-medium text-primary hover:underline">
          Criar conta
        </Link>
      </p>
    </>
  );
}
