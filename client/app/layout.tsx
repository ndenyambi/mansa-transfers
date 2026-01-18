import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "Mansa Transfers",
    template: "%s - Mansa Transfers",
  },
  description: "Handling payments accross Cameroon and Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main>{children}</main>
        <Toaster position="bottom-right" reverseOrder={false} />
      </body>
    </html>
  );
}
