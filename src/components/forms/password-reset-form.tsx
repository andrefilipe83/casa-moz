"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { requestPasswordResetAction } from "@/app/(auth)/actions";

export function PasswordResetForm() {
  const [state, formAction, isPending] = useActionState(
    requestPasswordResetAction,
    null
  );

  if (state?.success) {
    return (
      <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
        Se existir uma conta com esse email, receberá instruções para redefinir
        a password nos próximos minutos.
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          error={Boolean(state?.fieldErrors?.email)}
        />
        {state?.fieldErrors?.email ? (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.email}</p>
        ) : null}
      </div>

      <Button type="submit" className="w-full" isLoading={isPending}>
        Enviar instruções
      </Button>
    </form>
  );
}
