"use client";

import type { Product } from "@/types";
import { ENV, formatCurrencyXaf, formatDate, getImage } from "@/utils";
import { Check, Copy, Download, QrCode, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { ImageWithSkeleton } from "@/components";

const ProductCard = ({
  created_at,
  id,
  price,
  title,
  description,
  quantity,
  image,
}: Product) => {
  const shareLink = useMemo(() => `${ENV.FRONTEND_URL}/product/${id}`, [id]);

  // QR modal state
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  // Copy feedback (inside modal only)
  const [qrCopied, setQrCopied] = useState(false);

  useEffect(() => {
    if (!qrCopied) return;
    const t = window.setTimeout(() => setQrCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [qrCopied]);

  const openQrModal = async () => {
    setIsQrOpen(true);
    setQrCopied(false);

    try {
      const dataUrl = await QRCode.toDataURL(shareLink, {
        margin: 1,
        scale: 8,
        errorCorrectionLevel: "M",
        color: { dark: "#0f172a", light: "#ffffff" },
      });
      setQrDataUrl(dataUrl);
    } catch {
      setQrDataUrl(null);
    }
  };

  const closeQrModal = () => {
    setIsQrOpen(false);
    setQrDataUrl(null);
    setQrCopied(false);
  };

  const handleCopyFromModal = async () => {
    await navigator.clipboard.writeText(shareLink);
    setQrCopied(true);
  };

  // ✅ Download as PNG without DOM capture (avoids tainted canvas)
  const downloadQrAsImage = async () => {
    if (!qrDataUrl) return;

    const W = 720;
    const P = 40;
    const QR = 360;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const wrapText = (
      text: string,
      x: number,
      y: number,
      maxWidth: number,
      lineHeight: number,
    ) => {
      const words = text.split(" ");
      let line = "";
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          ctx.fillText(line.trim(), x, y);
          line = words[n] + " ";
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      if (line.trim()) ctx.fillText(line.trim(), x, y);
      return y;
    };

    // Load QR image (data URL = safe)
    const qrImg = new window.Image();
    qrImg.src = qrDataUrl;
    await new Promise<void>((resolve, reject) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => reject(new Error("Failed to load QR image"));
    });

    // Dynamic height based on link length
    ctx.font = "14px system-ui, -apple-system, Segoe UI, Roboto, Arial";
    const maxTextWidth = W - P * 2;
    const approxLines = Math.ceil(shareLink.length / 48);
    const linkBlockH = Math.min(approxLines, 4) * 18 + 18;
    const H = P + 54 + 10 + QR + 20 + linkBlockH + P;

    canvas.width = W;
    canvas.height = H;

    // Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 18px system-ui, -apple-system, Segoe UI, Roboto, Arial";
    ctx.fillText(title, P, P + 22);

    ctx.fillStyle = "#334155";
    ctx.font = "600 14px system-ui, -apple-system, Segoe UI, Roboto, Arial";
    ctx.fillText(formatCurrencyXaf(Number(price)), P, P + 44);

    // QR centered
    const qrX = Math.round((W - QR) / 2);
    const qrY = P + 60;

    ctx.fillStyle = "#f8fafc"; // slate-50
    ctx.fillRect(qrX - 16, qrY - 16, QR + 32, QR + 32);

    ctx.drawImage(qrImg, qrX, qrY, QR, QR);

    // Link block
    const linkY = qrY + QR + 28;
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(P, linkY - 18, W - P * 2, linkBlockH);

    ctx.fillStyle = "#334155";
    ctx.font = "12px system-ui, -apple-system, Segoe UI, Roboto, Arial";
    const endY = wrapText(shareLink, P + 12, linkY, maxTextWidth - 24, 18);

    // Footer hint
    ctx.fillStyle = "#94a3b8"; // slate-400
    ctx.font = "12px system-ui, -apple-system, Segoe UI, Roboto, Arial";
    ctx.fillText("Scan to open payment page", P, Math.min(endY + 26, H - P));

    // Export PNG
    const pngUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `payment-qr-${id}.png`;
    a.click();
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative overflow-hidden rounded-t-2xl border-b border-slate-100 bg-slate-50">
        <ImageWithSkeleton
          width={2048}
          height={2048}
          src={getImage(image)}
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
            {formatCurrencyXaf(Number(price))}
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

        {/* Only one action on the card now */}
        <button
          type="button"
          onClick={openQrModal}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
        >
          <QrCode className="h-4 w-4" aria-hidden="true" />
          <span>Show Link & QR Code</span>
        </button>
      </div>

      {/* QR Modal */}
      {isQrOpen ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close QR modal"
            onClick={closeQrModal}
            className="absolute inset-0 cursor-default bg-black/40"
          />

          <div className="relative mx-auto flex min-h-screen max-w-md items-center justify-center px-4 py-10">
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Payment QR Code
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Scan to open the payment page
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeQrModal}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-100"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable body (fits on screen, scrolls if needed) */}
              <div className="max-h-[calc(100vh-220px)] overflow-y-auto thin-scrollbar px-5 py-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatCurrencyXaf(Number(price))}
                      </p>
                    </div>
                    <div className="h-10 w-10 rounded-xl bg-slate-900" />
                  </div>

                  <div className="mt-4 flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    {qrDataUrl ? (
                      <ImageWithSkeleton
                        width={2048}
                        height={2048}
                        src={qrDataUrl}
                        alt="Payment QR Code"
                        className="h-52 w-52"
                      />
                    ) : (
                      <div className="h-52 w-52 animate-pulse rounded-xl bg-slate-200/70" />
                    )}
                  </div>

                  <p className="mt-4 break-all rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                    {shareLink}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopyFromModal}
                    className={[
                      "inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition",
                      "focus:outline-none focus:ring-4",
                      qrCopied
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 focus:ring-emerald-100"
                        : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus:ring-slate-100",
                    ].join(" ")}
                  >
                    {qrCopied ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{qrCopied ? "Copied" : "Copy link"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={downloadQrAsImage}
                    disabled={!qrDataUrl}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download
                  </button>
                </div>

                <p className="mt-3 text-center text-xs text-slate-500">
                  Download saves the QR + link as an image (PNG).
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ProductCard;
