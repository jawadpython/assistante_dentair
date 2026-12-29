import type { Metadata } from "next";
import { RegistrationsDashboard } from "@/components/registrations-dashboard";

export const metadata: Metadata = {
  title: "التسجيلات",
  robots: { index: false, follow: false },
};

export default function RegistrationsPage() {
  return <RegistrationsDashboard />;
}
