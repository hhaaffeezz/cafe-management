"use client";
import PageTransition from "@/components/layoutcomponent/PageTransition";

export default function CustomersLayout({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
