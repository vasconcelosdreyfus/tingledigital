import { z } from "zod";

/**
 * As mensagens são chaves de `contactForm.errors` em messages/*.json:
 * o servidor só valida, e a tela mostra o texto no idioma da página.
 */
export const contactSchema = z.object({
  name: z
    .string({ message: "nameRequired" })
    .trim()
    .min(1, "nameRequired")
    .min(2, "nameShort")
    .max(120, "nameLong"),
  // pipe: campo vazio para na primeira regra e não acumula "e-mail inválido".
  email: z
    .string({ message: "emailRequired" })
    .trim()
    .min(1, "emailRequired")
    .pipe(z.email("emailInvalid")),
  company: z.string().trim().max(120, "companyLong").optional().or(z.literal("")),
  // "Selecione…" envia texto vazio: o campo é opcional e isso equivale a não informar.
  projectType: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .enum(["produto", "consultoria", "utilities", "outro"], { message: "projectTypeInvalid" })
      .optional(),
  ),
  message: z
    .string({ message: "messageRequired" })
    .trim()
    .min(1, "messageRequired")
    .min(20, "messageShort")
    .max(4000, "messageLong"),
  // honeypot, must remain empty
  website: z.string().max(0, "spam-detected").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const CONTACT_ERROR_KEYS = [
  "nameRequired",
  "nameShort",
  "nameLong",
  "emailRequired",
  "emailInvalid",
  "companyLong",
  "projectTypeInvalid",
  "messageRequired",
  "messageShort",
  "messageLong",
] as const;

export type ContactErrorKey = (typeof CONTACT_ERROR_KEYS)[number];
