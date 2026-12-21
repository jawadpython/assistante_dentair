import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { adminLoginSchema } from "@/lib/validations/registration";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Saisissez votre adresse e-mail et votre mot de passe." },
      { status: 400 },
    );
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Saisissez une adresse e-mail et un mot de passe valides." },
      { status: 400 },
    );
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Identifiants invalides ou compte non autorisé." },
        { status: 401 },
      );
    }

    if (data.user.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "Identifiants invalides ou compte non autorisé." },
        { status: 401 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Le service de connexion est temporairement indisponible." },
      { status: 503 },
    );
  }
}
