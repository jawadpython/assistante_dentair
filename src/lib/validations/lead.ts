import { z } from "zod";

export const educationLevels = ["Niveau Bac", "Bac", "Autre"] as const;

export const leadSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "دخلي الاسم والنسب.")
    .max(120, "الاسم طويل بزاف."),
  age: z
    .number({ error: "دخلي السن ديالك." })
    .int("دخلي السن كرقم صحيح.")
    .positive("دخلي سن صحيح."),
  education_level: z
    .string()
    .trim()
    .min(1, "اختاري المستوى الدراسي.")
    .refine(
      (value) => educationLevels.includes(value as (typeof educationLevels)[number]),
      "اختاري المستوى من اللائحة.",
    ),
  city: z.string().trim().min(2, "دخلي المدينة.").max(100, "اسم المدينة طويل بزاف."),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
