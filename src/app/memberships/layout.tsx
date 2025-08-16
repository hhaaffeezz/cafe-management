"use client";
import PageTransition from "@/components/layoutcomponent/PageTransition";

export default function MembershipsLayout({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
