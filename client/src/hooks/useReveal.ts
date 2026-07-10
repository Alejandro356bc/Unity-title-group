import { useEffect, useRef, useState, RefObject } from 'react';

/**
 * Mirrors the original vanilla-JS scroll-reveal behavior:
 * adds a "visible" class once the element crosses the viewport threshold.
 */
export default function useReveal<T extends HTMLElement = HTMLElement>(threshold: number = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible] as const;
}
