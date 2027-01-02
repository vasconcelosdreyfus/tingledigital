import "server-only";
import { Resend, type ErrorResponse } from "resend";

const apiKey = process.env.RESEND_API_KEY;

if (!apiKey && process.env.NODE_ENV === "production") {
  console.error("[resend] RESEND_API_KEY is missing — emails will fail in production.");
}

export const resend = apiKey ? new Resend(apiKey) : null;

export const CONTACT_TO_EMAIL =
  process.env.CONTACT_TO_EMAIL ?? "contato@tingledigital.com";

export const CONTACT_FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ?? "no-reply@tingledigital.com";

export interface ContactEmailPayload {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  message: string;
}

// O SDK repassa o JSON do provedor sem validar os campos em tempo de execução.
const knownErrors = new Set<ErrorResponse["name"]>([
  "invalid_idempotency_key",
  "validation_error",
  "missing_api_key",
  "restricted_api_key",
  "invalid_api_key",
  "not_found",
  "method_not_allowed",
  "invalid_idempotent_request",
  "concurrent_idempotent_requests",
  "invalid_attachment",
  "invalid_from_address",
  "invalid_access",
  "invalid_parameter",
  "invalid_region",
  "missing_required_field",
  "monthly_quota_exceeded",
  "daily_quota_exceeded",
  "rate_limit_exceeded",
  "security_error",
  "application_error",
  "internal_server_error",
]);

export async function sendContactEmail(
  payload: ContactEmailPayload,
): Promise<"sent" | "rejected" | "unconfirmed"> {
  if (!resend) {
    return "rejected";
  }
  // O SDK 6.12.4 encaminha as opções ao fetch, mas só tipa um subconjunto delas.
  const options = { headers: {}, signal: AbortSignal.timeout(8_000) };
  const { data, error } = await resend.emails.send({
    from: `Tingle Site <${CONTACT_FROM_EMAIL}>`,
    to: [CONTACT_TO_EMAIL],
    replyTo: payload.email,
    subject: `[Site] Novo contato — ${payload.name}`,
    text: [
      `Nome: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.company ? `Empresa: ${payload.company}` : null,
      payload.projectType ? `Tipo: ${payload.projectType}` : null,
      "",
      "Mensagem:",
      payload.message,
    ]
      .filter(Boolean)
      .join("\n"),
  }, options);

  if (error) {
    const name = knownErrors.has(error.name) ? error.name : "unknown";
    const code = typeof error.statusCode === "number" ? error.statusCode : null;
    console.error("[contact] Resend", name, code);
    // Sem resposta, com timeout ou erro interno, o envio pode ter sido aceito.
    return code && code >= 400 && code < 500 && code !== 408 ? "rejected" : "unconfirmed";
  }
  return data?.id ? "sent" : "unconfirmed";
}
