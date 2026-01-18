import { AdminScreen } from "@/screens";
import { getAdminData } from "@/utils";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  description: "View total sales, number of products and analytics.",
};

const AdminPage = async () => {
  const payments = await getAdminData();
  return <AdminScreen payments={payments} />;
};

export default AdminPage;
