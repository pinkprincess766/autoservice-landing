import { useEffect, useState } from "react";

export function StickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("zapis");
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      const passed = entry.boundingClientRect.bottom < 0;
      setHidden(entry.isIntersecting || passed);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 p-3 backdrop-blur-sm md:hidden">
      <a
        href="#zapis"
        className="flex h-12 items-center justify-center rounded-md bg-brass text-base font-semibold text-brass-ink"
      >
        Записаться
      </a>
    </div>
  );
}
