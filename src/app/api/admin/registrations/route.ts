import { NextResponse } from "next/server";
import { z } from "zod";
import { trainingPrograms } from "@/config/trainings";
import { isAdminSession } from "@/lib/admin-auth";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import {
  registrationStatuses,
  type RegistrationStatus,
} from "@/lib/validations/registration";

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(registrationStatuses),
});

function safeSearchTerm(value: string | null) {
  return (
    value
      ?.trim()
      .slice(0, 80)
      .replace(/[^\p{L}\p{N}@+ _-]/gu, "")
      .replace(/\s+/g, " ") ?? ""
  );
}

export async function GET(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const url = new URL(request.url);
  const requestedPage = Number.parseInt(url.searchParams.get("page") ?? "1", 10);
  const page =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, 10000)
      : 1;
  const pageSize = 25;
  const trainingId = url.searchParams.get("training_id")?.trim() ?? "";
  const search = safeSearchTerm(url.searchParams.get("search"));

  if (
    trainingId &&
    !trainingPrograms.some((training) => training.id === trainingId)
  ) {
    return NextResponse.json(
      { error: "Le filtre de formation est invalide." },
      { status: 400 },
    );
  }

  try {
    const supabase = createSupabaseServiceClient();
    let query = supabase
      .from("registrations")
      .select(
        "id,full_name,phone,email,training_id,preferred_session,professional_status,message,status,created_at",
        { count: "exact" },
      )
      .order("created_at", { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (trainingId) query = query.eq("training_id", trainingId);
    if (search) {
      query = query.or(
        `full_name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`,
      );
    }

    const { data, error, count } = await query;
    if (error) {
      return NextResponse.json(
        { error: "Impossible de charger les demandes." },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        registrations: data ?? [],
        count: count ?? 0,
        page,
        pageSize,
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Impossible de charger les demandes." },
      { status: 503 },
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "La mise à jour demandée est invalide." },
      { status: 400 },
    );
  }

  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Vérifiez le statut sélectionné." },
      { status: 400 },
    );
  }

  try {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("registrations")
      .update({ status: parsed.data.status as RegistrationStatus })
      .eq("id", parsed.data.id)
      .select("id,status")
      .maybeSingle();

    if (error) {
      return NextResponse.json(
        { error: "Impossible de mettre à jour le statut." },
        { status: 503 },
      );
    }
    if (!data) {
      return NextResponse.json(
        { error: "Cette demande n’existe plus." },
        { status: 404 },
      );
    }

    return NextResponse.json({ registration: data });
  } catch {
    return NextResponse.json(
      { error: "Impossible de mettre à jour le statut." },
      { status: 503 },
    );
  }
}
