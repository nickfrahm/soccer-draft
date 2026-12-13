import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MBFC Soccer draft",
  description: "MBFC soccer draft app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
