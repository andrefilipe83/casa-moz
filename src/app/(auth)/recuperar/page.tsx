import type { Metadata } from "next";
import Link from "next/link";
import { PasswordResetForm } from "@/components/forms/password-reset-form";

export const metadata: Metadata = {
  title: "Recuperar Password",
  description: "Receba um email para redefinir a password da sua conta.",
};

export default function RecuperarPage() {
  return (
    <>
      <h1 className="mb-2 text-2xl font-bold text-gray-900">
        Recuperar Password
      </h1>
      <p className="mb-6 text-sm text-gray-600">
        Introduza o email da sua conta. Se existir, enviaremos instruções para
        redefinir a password.
      </p>

      <PasswordResetForm />

      <p className="mt-6 text-center text-sm text-gray-600">
        Lembra-se da password?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Iniciar Sessão
        </Link>
      </p>
    </>
  );
}
