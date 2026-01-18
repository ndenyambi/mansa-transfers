import { ProductPaymentScreen } from "@/screens";
import { Metadata } from "next";
import type { PageProps } from "@/types";
import { ENV, getSingleProduct } from "@/utils";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id, title, description } = await getSingleProduct(params);
  const url = ENV.FRONTEND_URL + "/product/" + id;
  const newDescription = description || `Purchase the product "${title}"`;

  return {
    title,
    description: newDescription,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: newDescription,
      url,
      type: "article",
    },
    twitter: { title, description: newDescription },
  };
}

const ProductPaymentPage = async ({ params }: PageProps) => {
  const product = await getSingleProduct(params);
  return <ProductPaymentScreen {...product} />;
};

export default ProductPaymentPage;
