"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { registerUserAction } from "@/app/(auth)/actions";

const ROLE_OPTIONS = [
  { value: "BUYER", label: "Comprador — procuro casa para comprar" },
  { value: "SELLER", label: "Vendedor — quero vender imóvel" },
  { value: "OWNER", label: "Proprietário — quero arrendar imóvel" },
  { value: "AGENT", label: "Agente — profissional individual" },
  { value: "AGENCY", label: "Agência — empresa imobiliária" },
] as const;

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerUserAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label
          htmlFor="role"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Tipo de conta
        </label>
        <Select
          id="role"
          name="role"
          defaultValue="BUYER"
          required
          error={Boolean(state?.fieldErrors?.role)}
        >
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        {state?.fieldErrors?.role ? (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.role}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Nome completo
        </label>
        <Input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          error={Boolean(state?.fieldErrors?.name)}
        />
        {state?.fieldErrors?.name ? (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.name}</p>
        ) : null}
      </div>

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

      <div>
        <label
          htmlFor="phone"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Telefone <span className="text-gray-400">(opcional)</span>
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+258 84 000 0000"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          error={Boolean(state?.fieldErrors?.password)}
        />
        <p className="mt-1 text-xs text-gray-500">Mínimo 8 caracteres.</p>
        {state?.fieldErrors?.password ? (
          <p className="mt-1 text-xs text-red-600">
            {state.fieldErrors.password}
          </p>
        ) : null}
      </div>

      {state?.error ? (
        <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </div>
      ) : null}

      <Button type="submit" className="w-full" isLoading={isPending}>
        Criar Conta
      </Button>
    </form>
  );
}
