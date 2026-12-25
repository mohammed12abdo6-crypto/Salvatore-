import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Fandom Trivia | تحدي المعجبين", description: "Trivia about TV shows and games, in Arabic and English." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body>{children}</body></html>;
}
