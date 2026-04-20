import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibility = new Map<string, number>();

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibility.set(id, entry.intersectionRatio);
          });
          let bestId = ids[0];
          let bestRatio = -1;
          visibility.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = key;
            }
          });
          if (bestRatio > 0) setActive(bestId);
        },
        { threshold: [0.2, 0.4, 0.6, 0.8], rootMargin: "-20% 0px -40% 0px" },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}
