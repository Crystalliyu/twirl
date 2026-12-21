import type { Metadata } from "next";
import { Bagel_Fat_One, Courier_Prime, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bagel = Bagel_Fat_One({
  variable: "--font-bagel",
  subsets: ["latin"],
  weight: "400",
});

const courier = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "twirl · 转圈圈",
  description: "Today's dance classes across Bay Area studios, in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${bagel.variable} ${courier.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <div className="candy-stripe h-2" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
