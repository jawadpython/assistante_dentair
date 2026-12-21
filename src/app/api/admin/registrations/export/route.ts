import { NextResponse } from "next/server";
import { trainingPrograms } from "@/config/trainings";
import { isAdminSession } from "@/lib/admin-auth";
import { toCsv } from "@/lib/csv";
import { createSupabaseServiceClient } from "@/lib/supabase/admin";
import { registrationStatuses } from "@/lib/validations/registration";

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
    const pageSize = 1000;
    const maxExportRows = 50000;
    const registrations = [];
    let totalCount = 0;

    for (let offset = 0; offset < maxExportRows; offset += pageSize) {
      let query = supabase
        .from("registrations")
        .select(
          "id,full_name,phone,email,training_id,preferred_session,professional_status,message,status,created_at",
          offset === 0 ? { count: "exact" } : undefined,
        )
        .order("created_at", { ascending: false })
        .range(offset, offset + pageSize - 1);

      if (trainingId) query = query.eq("training_id", trainingId);
      if (search) {
        query = query.or(
          `full_name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`,
        );
      }

      const { data, error, count } = await query;
      if (error) {
        return NextResponse.json(
          { error: "Impossible de générer le fichier." },
          { status: 503 },
        );
      }
      if (offset === 0) {
        totalCount = count ?? 0;
        if (totalCount > maxExportRows) {
          return NextResponse.json(
            {
              error:
                "L’export dépasse 50 000 demandes. Ajoutez un filtre avant de relancer l’export.",
            },
            { status: 413 },
          );
        }
      }

      const batch = data ?? [];
      registrations.push(...batch);
      if (batch.length < pageSize || registrations.length >= totalCount) break;
    }

    const statusLabels: Record<string, string> = {
      new: "Nouvelle",
      contacted: "Contactée",
      enrolled: "Inscrite",
      declined: "Clôturée",
    };
    const rows: Array<Array<unknown>> = [
      [
        "Date de réception",
        "Nom complet",
        "Téléphone",
        "E-mail",
        "Formation",
        "Session souhaitée",
        "Situation professionnelle",
        "Message",
        "Statut",
        "ID",
      ],
    ];

    for (const registration of registrations) {
      const isValidStatus = registrationStatuses.includes(
        registration.status as (typeof registrationStatuses)[number],
      );
      rows.push([
        registration.created_at,
        registration.full_name,
        registration.phone,
        registration.email,
        trainingPrograms.find(
          (training) => training.id === registration.training_id,
        )?.title ?? registration.training_id,
        registration.preferred_session,
        registration.professional_status,
        registration.message,
        isValidStatus ? statusLabels[registration.status] : registration.status,
        registration.id,
      ]);
    }

    const csv = `\uFEFF${toCsv(rows)}`;
    const filename = `candidatures-${new Date().toISOString().slice(0, 10)}.csv`;
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Impossible de générer le fichier." },
      { status: 503 },
    );
  }
}
