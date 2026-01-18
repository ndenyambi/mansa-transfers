import { Product } from "@/types";
import { formatCurrencyXaf, formatDate } from "@/utils";
import { Check, Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const ProductCard = ({
  created_at,
  id,
  imageUrl,
  price,
  title,
  description,
  quantity,
}: Product) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedId) return;
    const t = window.setTimeout(() => setCopiedId(null), 2200);
    return () => window.clearTimeout(t);
  }, [copiedId]);

  const handleCopyLink = async (productId: string) => {
    const fakeLink = `https://example.com/products/${productId}`;
    await navigator.clipboard.writeText(fakeLink);
    setCopiedId(productId);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative overflow-hidden rounded-t-2xl border-b border-slate-100 bg-slate-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Image
          width={2048}
          height={2048}
          src={imageUrl}
          alt={title}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{title}</p>
            <p className="mt-1 text-xs text-slate-500">
              Created {formatDate(created_at)}
            </p>
          </div>

          <p className="shrink-0 text-sm font-semibold text-slate-900">
            {formatCurrencyXaf(price)}
          </p>
        </div>

        {description ? (
          <p className="mt-3 line-clamp-2 text-sm text-slate-600">
            {description}
          </p>
        ) : (
          <p className="mt-3 text-sm text-slate-400 italic">No description</p>
        )}

        <div className="mt-4">
          <p className="text-xs text-slate-600">
            Qty:{" "}
            <span className="font-semibold text-slate-900">
              {typeof quantity === "number" ? quantity : "Unlimited"}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => handleCopyLink(id)}
          className={[
            "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition",
            "focus:outline-none focus:ring-4",
            copiedId === id
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 focus:ring-emerald-100"
              : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus:ring-slate-100",
          ].join(" ")}
        >
          {copiedId === id ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copiedId === id ? "Copied" : "Sharable Payment Link"}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
