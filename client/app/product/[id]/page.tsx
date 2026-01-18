import { ProductPaymentScreen } from "@/screens";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Payment",
  description: "Purchase a product of your choice",
};

const ProductPaymentPage = async () => {
  await new Promise((r) => setTimeout(r, 2_500));
  return <ProductPaymentScreen />;
};

export default ProductPaymentPage;
