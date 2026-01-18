import { AdminScreen } from "@/screens";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  description: "View total sales, number of products and analytics.",
};

const AdminPage = async () => {
  await new Promise((r) => setTimeout(r, 2500));
  return <AdminScreen />;
};

export default AdminPage;
