import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sherwin Guteza | Web & Software Developer",
  description:
    "Portfolio of Sherwin Guteza (Gutz), a web and software developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}