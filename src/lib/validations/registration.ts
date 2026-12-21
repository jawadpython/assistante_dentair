import { z } from "zod";

export const registrationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Saisissez votre nom complet.")
    .max(120, "Le nom ne peut pas dépasser 120 caractères."),
  phone: z
    .string()
    .trim()
    .min(8, "Saisissez un numéro de téléphone valide.")
    .max(30, "Le numéro ne peut pas dépasser 30 caractères.")
    .regex(/^[+()\d\s.-]+$/, "Vérifiez le format du numéro de téléphone."),
  email: z
    .string()
    .trim()
    .email("Saisissez une adresse e-mail valide.")
    .max(254, "L’adresse e-mail est trop longue."),
  training_id: z.string().trim().min(1, "Choisissez un programme."),
  preferred_session: z
    .string()
    .trim()
    .min(2, "Indiquez la période qui vous conviendrait.")
    .max(120, "La préférence ne peut pas dépasser 120 caractères."),
  professional_status: z
    .string()
    .trim()
    .min(2, "Indiquez votre situation actuelle.")
    .max(120, "La situation ne peut pas dépasser 120 caractères."),
  message: z
    .string()
    .trim()
    .max(2000, "Le message ne peut pas dépasser 2 000 caractères.")
    .optional()
    .or(z.literal("")),
  privacy_consent: z.boolean().refine((value) => value, {
    message: "Votre accord est nécessaire pour envoyer la demande.",
  }),
  website: z.string().max(300).optional(),
  turnstile_token: z.string().max(2048).optional(),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
});

export const registrationStatuses = [
  "new",
  "contacted",
  "enrolled",
  "declined",
] as const;

export type RegistrationStatus = (typeof registrationStatuses)[number];

export const registrationStatusLabels: Record<RegistrationStatus, string> = {
  new: "Nouvelle",
  contacted: "Contactée",
  enrolled: "Inscrite",
  declined: "Clôturée",
};
