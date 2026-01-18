import { ProductPaymentScreen } from "@/screens";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Payment",
  description: "Purchase a product of your choice",
};

const ProductPaymentPage = () => {
  return <ProductPaymentScreen />;
};

export default ProductPaymentPage;
