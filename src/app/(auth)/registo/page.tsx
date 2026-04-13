import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms/register-form";
import { SocialAuthButtons } from "@/components/forms/social-auth-buttons";

export const metadata: Metadata = {
  title: "Criar Conta",
  description: "Registe-se no Casa Mozambique para anunciar imóveis, guardar favoritos e contactar agências.",
};

export default function RegistoPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold text-gray-900">Criar Conta</h1>
      <p className="mb-6 text-sm text-gray-600">
        Crie a sua conta gratuita e comece a usar o Casa Mozambique.
      </p>

      <RegisterForm />

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs uppercase text-gray-400">ou</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialAuthButtons />

      <p className="mt-6 text-center text-sm text-gray-600">
        Já tem conta?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Iniciar Sessão
        </Link>
      </p>

      <p className="mt-4 text-center text-xs text-gray-500">
        Ao criar conta aceita os nossos{" "}
        <Link href="/termos" className="underline hover:text-primary">
          Termos e Condições
        </Link>
        .
      </p>
    </>
  );
}
