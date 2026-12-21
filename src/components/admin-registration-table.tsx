"use client";

import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  LogOut,
  RefreshCw,
  Search,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { trainingPrograms } from "@/config/trainings";
import {
  registrationStatusLabels,
  registrationStatuses,
  type RegistrationStatus,
} from "@/lib/validations/registration";

type Registration = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  training_id: string;
  preferred_session: string;
  professional_status: string;
  message: string | null;
  status: RegistrationStatus;
  created_at: string;
};

type ListResponse = {
  registrations: Registration[];
  count: number;
  page: number;
  pageSize: number;
  error?: string;
};

const statusStyles: Record<RegistrationStatus, string> = {
  new: "bg-blue-50 text-blue-800",
  contacted: "bg-amber-50 text-amber-800",
  enrolled: "bg-emerald-50 text-emerald-800",
  declined: "bg-slate-100 text-slate-600",
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date inconnue";
  return new Intl.DateTimeFormat("fr-MA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function AdminRegistrationTable() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [trainingId, setTrainingId] = useState("");
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page) });
    if (search) params.set("search", search);
    if (trainingId) params.set("training_id", trainingId);

    setLoading(true);
    setError("");
    fetch(`/api/admin/registrations?${params.toString()}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(async (response) => {
        const result = (await response.json().catch(() => null)) as
          | ListResponse
          | null;
        if (!response.ok || !result) {
          throw new Error(result?.error ?? "Impossible de charger les demandes.");
        }
        setRegistrations(result.registrations);
        setCount(result.count);
      })
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === "AbortError") {
          return;
        }
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Impossible de charger les demandes.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [page, search, trainingId, refreshKey]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(count / 25)), [count]);

  async function updateStatus(id: string, status: RegistrationStatus) {
    const previous = registrations.find((item) => item.id === id)?.status;
    if (!previous || previous === status) return;

    setUpdatingId(id);
    setError("");
    setRegistrations((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    try {
      const response = await fetch("/api/admin/registrations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;
      if (!response.ok) {
        throw new Error(result?.error ?? "La mise à jour a échoué.");
      }
    } catch (requestError) {
      setRegistrations((current) =>
        current.map((item) =>
          item.id === id ? { ...item, status: previous } : item,
        ),
      );
      setError(
        requestError instanceof Error
          ? requestError.message
          : "La mise à jour a échoué.",
      );
    } finally {
      setUpdatingId("");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  const exportParams = new URLSearchParams();
  if (search) exportParams.set("search", search);
  if (trainingId) exportParams.set("training_id", trainingId);
  const exportHref = `/api/admin/registrations/export${
    exportParams.size ? `?${exportParams.toString()}` : ""
  }`;

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <header className="flex flex-col gap-5 border-b border-line pb-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue">
            Espace sécurisé
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-editorial text-ink">
            Candidatures
          </h1>
          <p className="mt-2 text-sm text-muted">
            Consultez les demandes reçues et mettez leur statut à jour.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:bg-mist sm:self-center"
        >
          <LogOut aria-hidden="true" size={16} />
          Déconnexion
        </button>
      </header>

      <section aria-label="Filtres des candidatures" className="py-6">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Rechercher une candidature</span>
            <Search
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              size={17}
            />
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Rechercher par nom, e-mail ou téléphone"
              className="admin-field w-full pl-10"
            />
          </label>
          <label>
            <span className="sr-only">Filtrer par formation</span>
            <select
              value={trainingId}
              onChange={(event) => {
                setTrainingId(event.target.value);
                setPage(1);
              }}
              className="admin-field w-full min-w-[230px]"
            >
              <option value="">Toutes les formations</option>
              {trainingPrograms.map((training) => (
                <option key={training.id} value={training.id}>
                  {training.title}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            disabled={loading}
            className="admin-field inline-flex items-center justify-center gap-2 px-4 disabled:opacity-60"
          >
            <RefreshCw
              aria-hidden="true"
              className={loading ? "animate-spin" : ""}
              size={16}
            />
            Actualiser
          </button>
          <a
            href={exportHref}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-navy px-4 text-sm font-semibold text-white transition hover:bg-blue"
          >
            <ArrowDownToLine aria-hidden="true" size={16} />
            Exporter CSV
          </a>
        </div>
        <p className="mt-3 text-xs text-muted" aria-live="polite">
          {count} demande{count > 1 ? "s" : ""} trouvée{count > 1 ? "s" : ""}
        </p>
      </section>

      {error && (
        <p
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
          role="alert"
        >
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-[1120px] w-full border-collapse text-left">
            <thead className="bg-mist text-[11px] uppercase tracking-[0.13em] text-muted">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Demande reçue
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Candidat·e
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Formation
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Session & situation
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Message
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-14 text-center text-sm text-muted"
                  >
                    Chargement des candidatures…
                  </td>
                </tr>
              ) : registrations.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-14 text-center text-sm text-muted"
                  >
                    Aucune demande ne correspond à votre recherche.
                  </td>
                </tr>
              ) : (
                registrations.map((registration) => (
                  <tr key={registration.id} className="align-top">
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-muted">
                      {formatDate(registration.created_at)}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-ink">
                        {registration.full_name}
                      </p>
                      <a
                        href={`mailto:${registration.email}`}
                        className="mt-1 block text-xs text-blue hover:underline"
                      >
                        {registration.email}
                      </a>
                      <a
                        href={`tel:${registration.phone.replace(/[^\d+]/g, "")}`}
                        className="mt-1 block text-xs text-muted hover:text-blue"
                      >
                        {registration.phone}
                      </a>
                    </td>
                    <td className="max-w-[230px] px-5 py-4 text-sm leading-6 text-ink">
                      {trainingPrograms.find(
                        (training) => training.id === registration.training_id,
                      )?.title ?? registration.training_id}
                    </td>
                    <td className="px-5 py-4 text-sm leading-6 text-muted">
                      <p>{registration.preferred_session}</p>
                      <p className="mt-1 text-xs">
                        {registration.professional_status}
                      </p>
                    </td>
                    <td className="max-w-[250px] px-5 py-4 text-sm leading-6 text-muted">
                      {registration.message ? (
                        <details>
                          <summary className="cursor-pointer text-blue">
                            Lire le message
                          </summary>
                          <p className="mt-2 whitespace-pre-wrap break-words text-ink">
                            {registration.message}
                          </p>
                        </details>
                      ) : (
                        <span className="text-slate-400">Aucun message</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <label className="sr-only" htmlFor={`status-${registration.id}`}>
                        Statut de {registration.full_name}
                      </label>
                      <select
                        id={`status-${registration.id}`}
                        value={registration.status}
                        disabled={updatingId === registration.id}
                        onChange={(event) =>
                          updateStatus(
                            registration.id,
                            event.target.value as RegistrationStatus,
                          )
                        }
                        className={`min-h-9 rounded-full border-0 px-3 text-xs font-semibold outline-none ring-1 ring-inset ring-transparent focus:ring-blue ${
                          statusStyles[registration.status]
                        }`}
                      >
                        {registrationStatuses.map((status) => (
                          <option key={status} value={status}>
                            {registrationStatusLabels[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-4 sm:px-5">
          <span className="text-xs text-muted">
            Page {page} sur {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1 || loading}
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line px-3 text-xs font-semibold text-ink transition hover:bg-mist disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft aria-hidden="true" size={14} />
              Précédente
            </button>
            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              disabled={page >= totalPages || loading}
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line px-3 text-xs font-semibold text-ink transition hover:bg-mist disabled:cursor-not-allowed disabled:opacity-45"
            >
              Suivante
              <ArrowRight aria-hidden="true" size={14} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-muted">
        L’export contient les résultats correspondant aux filtres actifs et
        peut inclure des données personnelles. Conservez-le de façon sécurisée.
      </p>
    </div>
  );
}
