"use client";

import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { Search, UsersRound } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getFirebaseDb } from "@/lib/firebase/client";

type RegistrationRecord = {
  id: string;
  full_name: string;
  phone: string;
  age: number;
  education_level: string;
  city: string;
  created_at: Timestamp | null;
};

function formatDate(timestamp: Timestamp | null) {
  if (!timestamp) return "—";
  return new Intl.DateTimeFormat("ar-MA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(timestamp.toDate());
}

export function RegistrationsDashboard() {
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const registrationsQuery = query(
      collection(getFirebaseDb(), "registrations"),
      orderBy("created_at", "desc"),
      limit(500),
    );

    return onSnapshot(
      registrationsQuery,
      (snapshot) => {
        setRecords(
          snapshot.docs.map((document) => {
            const data = document.data();
            return {
              id: document.id,
              full_name: String(data.full_name ?? ""),
              phone: String(data.phone ?? ""),
              age: typeof data.age === "number" ? data.age : 0,
              education_level: String(data.education_level ?? ""),
              city: String(data.city ?? ""),
              created_at:
                data.created_at instanceof Timestamp ? data.created_at : null,
            };
          }),
        );
        setError("");
        setLoading(false);
      },
      () => {
        setRecords([]);
        setError("تعذر تحميل التسجيلات. تأكدي من إعدادات Firestore Rules.");
        setLoading(false);
      },
    );
  }, []);

  const filteredRecords = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    if (!term) return records;
    return records.filter((record) =>
      [
        record.full_name,
        record.phone,
        record.age,
        record.education_level,
        record.city,
      ].some((value) => String(value).toLocaleLowerCase().includes(term)),
    );
  }, [records, search]);

  return (
    <main className="min-h-[calc(100vh-72px)] bg-mist px-4 py-8 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-3 border-b border-line pb-6">
          <p className="text-xs font-bold uppercase tracking-wide text-green">
            SYNET Formation
          </p>
          <h1 className="text-2xl font-bold text-ink">التسجيلات</h1>
          <p className="text-sm leading-6 text-muted">
            {records.length} تسجيل محفوظ
          </p>
        </header>

        <section
          aria-label="بحث التسجيلات"
          className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <label className="relative block w-full sm:max-w-md">
            <span className="sr-only">
              بحث بالاسم أو الهاتف أو المدينة أو المستوى
            </span>
            <Search
              aria-hidden="true"
              size={17}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="بحث بالاسم أو الهاتف أو المدينة أو المستوى"
              className="admin-field w-full pr-10"
            />
          </label>
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <UsersRound aria-hidden="true" size={17} />
            {filteredRecords.length} نتيجة
          </p>
        </section>

        {error && (
          <p
            className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800"
            role="alert"
          >
            {error}
          </p>
        )}

        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] border-collapse text-right">
              <thead className="bg-sky/70 text-xs font-bold text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3.5">تاريخ التسجيل</th>
                  <th scope="col" className="px-4 py-3.5">الاسم والنسب</th>
                  <th scope="col" className="px-4 py-3.5">رقم الهاتف</th>
                  <th scope="col" className="px-4 py-3.5">السن</th>
                  <th scope="col" className="px-4 py-3.5">المستوى الدراسي</th>
                  <th scope="col" className="px-4 py-3.5">المدينة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm text-ink">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      جاري تحميل التسجيلات…
                    </td>
                  </tr>
                ) : filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted">
                      ما كاين حتى تسجيل مطابق للبحث.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-mist">
                      <td className="whitespace-nowrap px-4 py-3.5 text-muted">
                        {formatDate(record.created_at)}
                      </td>
                      <td className="px-4 py-3.5 font-semibold">
                        {record.full_name}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5" dir="ltr">
                        <a
                          href={`tel:${record.phone.replace(/[^\d+]/g, "")}`}
                          className="text-green underline-offset-2 hover:underline"
                        >
                          {record.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3.5" dir="ltr">
                        {record.age}
                      </td>
                      <td className="px-4 py-3.5" dir="ltr">
                        {record.education_level}
                      </td>
                      <td className="px-4 py-3.5">{record.city}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="border-t border-line px-4 py-3 text-xs leading-5 text-muted">
            الصفحة مفتوحة للعرض. كيبانو آخر 500 تسجيل.
          </p>
        </div>
      </div>
    </main>
  );
}
