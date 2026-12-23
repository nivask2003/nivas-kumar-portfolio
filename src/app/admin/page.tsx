import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import {
  isAdminAuthenticated,
  isAdminPasswordConfigured,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Admin Panel | Nivas Kumar Portfolio",
  },
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [configured, authenticated] = await Promise.all([
    Promise.resolve(isAdminPasswordConfigured()),
    isAdminAuthenticated(),
  ]);

  return (
    <AdminDashboard
      initialConfigured={configured}
      initialAuthenticated={authenticated}
    />
  );
}
