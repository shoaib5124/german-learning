import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "Daily Deutsch | Master German from A1 to B2",
  description:
    "German learning for English speakers. Start A1 instantly, track your progress, and let the system find your weak spots.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        <Header />
        <main className="pt-16 md:pt-18">{children}</main>
      </body>
    </html>
  );
}