import { notFound } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import {
  getAdminSecretKey,
  isAuthorizedAdminRequest,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Command Deck",
  robots: { index: false, follow: false },
};

export default async function PrivateAdminCommandPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const authorized = await isAuthorizedAdminRequest(key);
  if (!authorized) {
    notFound();
  }

  return <AdminDashboardClient adminKey={key || getAdminSecretKey()} />;
}
