"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, LoaderCircle, MessageCircle } from "lucide-react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { getFirebaseDb } from "@/lib/firebase/client";
import {
  leadSchema,
  type LeadFormValues,
} from "@/lib/validations/lead";
import { useState } from "react";

const fieldClass =
  "mt-2 min-h-12 w-full rounded-lg border border-line bg-white px-4 text-base text-ink outline-none transition placeholder:text-slate-400 focus:border-green focus:ring-4 focus:ring-green/10";

function FieldError({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p className="mt-1.5 text-sm leading-6 text-red-700" role="alert">
      {children}
    </p>
  );
}

export function RegistrationForm() {
  const [submitError, setSubmitError] = useState("");
  const [whatsappFallback, setWhatsappFallback] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      full_name: "",
      phone: "",
      age: undefined,
      education_level: "",
      city: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError("");
    const message = [
      "السلام عليكم، بغيت نسجل فـ تكوين Assistante Dentaire Professionnelle مع SYNET Formation.",
      `الاسم والنسب: ${values.full_name}`,
      `رقم الهاتف: ${values.phone}`,
      `السن: ${values.age}`,
      `المستوى الدراسي: ${values.education_level}`,
      `المدينة: ${values.city}`,
    ].join("\n");

    const whatsappUrl = new URL(
      `https://wa.me/${siteConfig.whatsappNumber}`,
    );
    whatsappUrl.searchParams.set("text", message);
    const whatsappHref = whatsappUrl.toString();
    setWhatsappFallback(whatsappHref);

    try {
      await addDoc(collection(getFirebaseDb(), "registrations"), {
        full_name: values.full_name,
        phone: values.phone,
        age: values.age,
        education_level: values.education_level,
        city: values.city,
        status: "new",
        created_at: serverTimestamp(),
      });
    } catch {
      setSubmitError(
        "ما قدرناش نحفظو التسجيل دابا. عاودي المحاولة أو كمّلي عبر WhatsApp.",
      );
      return;
    }

    window.location.assign(whatsappHref);
  });

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-7 lg:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-sky text-green">
          <MessageCircle aria-hidden="true" size={19} />
        </span>
        <div>
          <h3 className="text-lg font-bold text-ink">معلومات التسجيل</h3>
          <p className="mt-1 text-sm leading-6 text-muted">
            المعلومات ديالك غادي تتحل مباشرة فـ WhatsApp باش تأكدي التسجيل.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="lead-full-name" className="form-label">
            الاسم والنسب <span dir="ltr">(Nom et prénom)</span>
            <span aria-hidden="true" className="text-orange">
              {" "}
              *
            </span>
          </label>
          <input
            id="lead-full-name"
            autoComplete="name"
            dir="auto"
            placeholder="الاسم والنسب"
            className={fieldClass}
            aria-invalid={Boolean(errors.full_name)}
            aria-describedby={
              errors.full_name ? "lead-full-name-error" : undefined
            }
            {...register("full_name")}
          />
          <span id="lead-full-name-error">
            <FieldError>{errors.full_name?.message}</FieldError>
          </span>
        </div>

        <div>
          <label htmlFor="lead-phone" className="form-label">
            رقم الهاتف <span dir="ltr">(Téléphone)</span>
            <span aria-hidden="true" className="text-orange">
              {" "}
              *
            </span>
          </label>
          <input
            id="lead-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            placeholder="+212 6…"
            className={fieldClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
            {...register("phone")}
          />
          <span id="lead-phone-error">
            <FieldError>{errors.phone?.message}</FieldError>
          </span>
        </div>

        <div>
          <label htmlFor="lead-age" className="form-label">
            السن <span dir="ltr">(Âge)</span>
            <span aria-hidden="true" className="text-orange">
              {" "}
              *
            </span>
          </label>
          <input
            id="lead-age"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            dir="ltr"
            placeholder="السن"
            className={fieldClass}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? "lead-age-error" : undefined}
            {...register("age", { valueAsNumber: true })}
          />
          <span id="lead-age-error">
            <FieldError>{errors.age?.message}</FieldError>
          </span>
        </div>

        <div>
          <label htmlFor="education-level" className="form-label">
            المستوى الدراسي <span dir="ltr">(Niveau scolaire)</span>
            <span aria-hidden="true" className="text-orange">
              {" "}
              *
            </span>
          </label>
          <select
            id="education-level"
            dir="auto"
            className={fieldClass}
            aria-invalid={Boolean(errors.education_level)}
            aria-describedby={
              errors.education_level ? "education-level-error" : undefined
            }
            {...register("education_level")}
          >
            <option value="">اختاري المستوى الدراسي</option>
            <option value="Niveau Bac">Niveau Bac</option>
            <option value="Bac">Bac</option>
            <option value="Autre">Autre</option>
          </select>
          <span id="education-level-error">
            <FieldError>{errors.education_level?.message}</FieldError>
          </span>
        </div>

        <div>
          <label htmlFor="lead-city" className="form-label">
            المدينة <span dir="ltr">(Ville)</span>
            <span aria-hidden="true" className="text-orange">
              {" "}
              *
            </span>
          </label>
          <input
            id="lead-city"
            autoComplete="address-level2"
            dir="auto"
            placeholder="المدينة"
            className={fieldClass}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "lead-city-error" : undefined}
            {...register("city")}
          />
          <span id="lead-city-error">
            <FieldError>{errors.city?.message}</FieldError>
          </span>
        </div>

        {submitError && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800"
            role="alert"
          >
            <p>{submitError}</p>
            {whatsappFallback && (
              <a
                href={whatsappFallback}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-9 items-center gap-2 font-bold underline underline-offset-2"
              >
                كمّلي التسجيل عبر WhatsApp
                <ArrowLeft aria-hidden="true" size={15} />
              </a>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-lg bg-orange px-5 py-3 text-sm font-bold leading-6 text-ink transition hover:bg-orange/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                aria-hidden="true"
                className="animate-spin"
                size={18}
              />
              كيتوجد الطلب…
            </>
          ) : (
            <>
              أرسلي معلومات التسجيل عبر WhatsApp
              <ArrowLeft aria-hidden="true" size={17} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
