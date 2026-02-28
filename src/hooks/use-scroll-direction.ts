import { useEffect, useState } from "react";
import type { RefObject } from "react";

type ScrollDirection = "up" | "down";

export function useScrollDirection(
  scrollContainerRef?: RefObject<HTMLElement | null>,
  threshold = 10
): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>("up");

  useEffect(() => {
    const container = scrollContainerRef?.current;
    let lastPosition = container ? container.scrollTop : window.scrollY;

    const handleScroll = () => {
      const currentPosition = container
        ? container.scrollTop
        : window.scrollY;
      const diff = currentPosition - lastPosition;

      if (Math.abs(diff) < threshold) {
        return;
      }

      setDirection(diff > 0 ? "down" : "up");
      lastPosition = currentPosition;
    };

    const target: HTMLElement | Window = container ?? window;
    target.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      target.removeEventListener("scroll", handleScroll);
    };
  }, [scrollContainerRef, threshold]);

  return direction;
}

