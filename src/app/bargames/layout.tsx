"use client";
import PageTransition from "@/components/layoutcomponent/PageTransition";

export default function BarGamesLayout({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
