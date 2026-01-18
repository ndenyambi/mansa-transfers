import { NotFoundScreen } from "@/screens";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for was not found.",
};

export default function NotFound() {
  return <NotFoundScreen />;
}
