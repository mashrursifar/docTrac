"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/shared/LoadingState";

export default function DeferredDashboardChart({ component: Chart, ...props }) {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="h-full">
      {isNearViewport ? (
        <Chart {...props} />
      ) : (
        <Skeleton className="h-[280px] w-full rounded-[12px]" />
      )}
    </div>
  );
}
