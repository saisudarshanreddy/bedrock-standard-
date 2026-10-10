import { useEffect, useRef, useState } from 'react';

/**
 * A hook that pauses CSS animations on the target element when it is outside the viewport.
 * Apply the returned `ref` to the element and use `isPaused` to conditionally append 
 * a `.animation-paused` class to it.
 */
export function useAnimationCulling<T extends Element = Element>() {
  const ref = useRef<T>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Pause if it's NOT intersecting
        setIsPaused(!entry.isIntersecting);
      },
      {
        rootMargin: '100px', // slight buffer
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, isPaused };
}
