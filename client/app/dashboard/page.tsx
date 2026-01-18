import { DashboardScreen } from "@/screens";
import { getDashboardData } from "@/utils";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your products and payments",
};

const DashboardPage = async () => {
  const data = await getDashboardData();
  return <DashboardScreen {...data} />;
};

export default DashboardPage;
