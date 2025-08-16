"use client";
import PageTransition from "@/components/layoutcomponent/PageTransition";

export default function CafeItemsLayout({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
