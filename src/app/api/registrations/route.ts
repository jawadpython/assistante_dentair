import { NextResponse } from "next/server";
import { trainingPrograms } from "@/config/trainings";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import { registrationSchema } from "@/lib/validations/registration";

export const runtime = "nodejs";

async function verifyTurnstile(
  token: string | undefined,
  request: Request,
): Promise<"valid" | "invalid" | "misconfigured"> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  if (!secret && !siteKey) return "valid";
  if (!secret || !siteKey) return "misconfigured";
  if (!token) return "invalid";

  const body = new URLSearchParams({
    secret,
    response: token,
  });
  const forwardedFor = request.headers.get("x-forwarded-for");
  const remoteIp = forwardedFor?.split(",")[0]?.trim();
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
      },
    );
    if (!response.ok) return "invalid";
    const result = (await response.json()) as { success?: boolean };
    return result.success ? "valid" : "invalid";
  } catch {
    return "invalid";
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Le formulaire reçu est incomplet." },
      { status: 400 },
    );
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Vérifiez les champs du formulaire puis réessayez." },
      { status: 400 },
    );
  }

  // Quietly accept, but do not store, submissions caught by the honeypot.
  if (parsed.data.website?.trim()) {
    return NextResponse.json({ ok: true });
  }

  const turnstileResult = await verifyTurnstile(
    parsed.data.turnstile_token,
    request,
  );
  if (turnstileResult === "misconfigured") {
    return NextResponse.json(
      { error: "La protection anti-spam n’est pas encore configurée." },
      { status: 503 },
    );
  }
  if (turnstileResult === "invalid") {
    return NextResponse.json(
      {
        error:
          "La vérification anti-spam a échoué. Actualisez la page et réessayez.",
      },
      { status: 400 },
    );
  }

  const trainingExists = trainingPrograms.some(
    (program) => program.id === parsed.data.training_id,
  );
  if (!trainingExists) {
    return NextResponse.json(
      { error: "Le programme sélectionné n’est pas disponible." },
      { status: 400 },
    );
  }

  try {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("registrations").insert({
      full_name: parsed.data.full_name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      training_id: parsed.data.training_id,
      preferred_session: parsed.data.preferred_session,
      professional_status: parsed.data.professional_status,
      message: parsed.data.message || null,
      status: "new",
      privacy_consent_at: new Date().toISOString(),
    });

    if (error) {
      console.error("[registration] Database insert failed.");
      return NextResponse.json(
        {
          error:
            "Le formulaire est temporairement indisponible. Réessayez plus tard.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        error:
          "Le formulaire est temporairement indisponible. Réessayez plus tard.",
      },
      { status: 503 },
    );
  }
}
