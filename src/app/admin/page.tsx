import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminRegistrationTable } from "@/components/admin-registration-table";
import { isAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Gestion des candidatures",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminSession())) {
    redirect("/admin/login");
  }

  return (
    <main lang="fr" dir="ltr" className="min-h-screen bg-mist">
      <AdminRegistrationTable />
    </main>
  );
}
