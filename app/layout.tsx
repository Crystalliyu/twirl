import type { Metadata } from "next";
import { Bagel_Fat_One, Geist } from "next/font/google";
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


export const metadata: Metadata = {
  title: "twirl",
  description: "Today's dance classes across Bay Area studios, in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${bagel.variable} h-full antialiased`}
    >
      {/* Browser extensions such as Grammarly add attributes to <body>
          before React loads; this silences that one harmless mismatch. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
