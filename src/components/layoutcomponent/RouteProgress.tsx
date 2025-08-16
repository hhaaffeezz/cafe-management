"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

export default function RouteProgress() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (pathname !== previousPath.current) {
      // Route change started
      NProgress.start();
      previousPath.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    // Route change completed
    NProgress.done();
  }, [pathname]);

  return null;
}
