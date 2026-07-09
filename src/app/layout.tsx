import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Home | Sabar Menanti | Singapore",
  description: "Sabar Menanti was opened in the nasi padang belt of the famous Kandahar Street in Kampong Glam over 57 years ago. Authentic Nasi Padang Since 1920s.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
