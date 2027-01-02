"use client";

import * as React from "react";
import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm, type FieldError, type Resolver } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  CONTACT_ERROR_KEYS,
  contactSchema,
  type ContactErrorKey,
  type ContactInput,
} from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

const projectTypes = ["produto", "consultoria", "utilities", "outro"] as const;

/** Ordem da tela, para o resumo de erros seguir a leitura. */
const FIELDS = ["name", "email", "company", "projectType", "message"] as const;

type SubmitState = "idle" | "submitting" | "success" | "error" | "unconfirmed";

function errorKey(error: FieldError | undefined): ContactErrorKey | undefined {
  return CONTACT_ERROR_KEYS.find((key) => key === error?.message);
}

export function ContactForm({
  initialMessage = "",
  initialProjectType,
}: {
  initialMessage?: string;
  initialProjectType?: ContactInput["projectType"];
}) {
  const t = useTranslations("contactForm");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, submitCount },
    reset,
  } = useForm<ContactInput>({
    mode: "onTouched",
    resolver: standardSchemaResolver(contactSchema) as Resolver<ContactInput>,
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: initialProjectType ?? (initialMessage ? "outro" : undefined),
      message: initialMessage,
      website: "",
    },
  });

  const [state, setState] = React.useState<SubmitState>("idle");

  const onSubmit = async (values: ContactInput) => {
    setState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        signal: AbortSignal.timeout(12_000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!res.ok || result?.ok !== true) {
        setState(result?.error === "rejected" || res.status === 400 ? "error" : "unconfirmed");
        return;
      }
      setState("success");
      reset();
      router.push("/obrigado");
    } catch {
      setState("unconfirmed");
    }
  };

  const messages = FIELDS.flatMap((field) => {
    const key = errorKey(errors[field] as FieldError | undefined);
    return key ? [{ field, text: t(`errors.${key}`) }] : [];
  });
  const errorFor = (field: (typeof FIELDS)[number]) => messages.find((m) => m.field === field)?.text;

  /** Liga o campo ao seu erro: o leitor de tela anuncia inválido e lê o motivo. */
  const fieldProps = (field: (typeof FIELDS)[number], required = false) => {
    const error = errorFor(field);
    return {
      id: field,
      ...register(field),
      "aria-invalid": error ? (true as const) : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
      "aria-required": required || undefined,
      className: inputClass(Boolean(error)),
    };
  };

  if (state === "success") {
    return (
      <div role="status" className="border-t-2 border-[var(--status-published)] bg-[var(--surface-elevated)] p-8">
        <p className="text-eyebrow flex items-center gap-2" style={{ color: "var(--status-published)" }}>
          <CircleCheck aria-hidden className="size-5" />
          {t("successEyebrow")}
        </p>
        <h3 className="text-display-3 mt-3">{t("successTitle")}</h3>
        <p className="mt-3 text-lg text-[var(--text-secondary)]">{t("successBody")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <input
        type="text"
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        {...register("website")}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {/* A região existe desde o início; ao enviar com erro, o conteúdo novo é anunciado.
          O foco vai para o primeiro campo inválido (react-hook-form). */}
      <div role="alert" className="sr-only">
        {messages.length > 0 && submitCount > 0 && (
          <p key={submitCount}>
            {t("errorSummary", { count: messages.length })} {messages.map((m) => m.text).join(" ")}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={t("name")} error={errorFor("name")} htmlFor="name">
          <input type="text" autoComplete="name" {...fieldProps("name", true)} />
        </Field>
        <Field label={t("email")} error={errorFor("email")} htmlFor="email">
          <input type="email" autoComplete="email" {...fieldProps("email", true)} />
        </Field>
      </div>

      <Field label={t("company")} error={errorFor("company")} htmlFor="company">
        <input type="text" autoComplete="organization" {...fieldProps("company")} />
      </Field>

      <Field label={t("projectType")} error={errorFor("projectType")} htmlFor="projectType">
        <select {...fieldProps("projectType")}>
          <option value="">{t("select")}</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {t(`types.${type}`)}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t("message")} error={errorFor("message")} htmlFor="message">
        <textarea
          rows={6}
          {...fieldProps("message", true)}
          className={cn(inputClass(Boolean(errorFor("message"))), "min-h-[120px] resize-y")}
          placeholder={t("placeholder")}
        />
      </Field>

      {(state === "error" || state === "unconfirmed") && (
        <p role="alert" className="flex gap-2 rounded-md border border-[var(--error)] p-4 text-sm text-[var(--error)]">
          <ErrorIcon />
          {t(state === "error" ? "sendError" : "sendUnconfirmed")}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={state === "submitting"}>
          {state === "submitting" ? t("submitting") : t("submit")}
        </Button>
        <p className="text-sm text-[var(--text-secondary)]">{t("responseTime")}</p>
      </div>
    </form>
  );
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5v4M8 11v.5" strokeLinecap="round" />
    </svg>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" id={`${htmlFor}-error`} className="mt-2 flex gap-1.5 text-sm text-[var(--error)]">
          <ErrorIcon />
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "block w-full rounded-md border bg-[var(--bg)] px-4 py-3 text-base text-[var(--text)] transition-colors",
    hasError
      ? "border-2 border-[var(--error)]"
      : "border-[var(--field-border)] hover:border-[var(--text)]",
  );
}
