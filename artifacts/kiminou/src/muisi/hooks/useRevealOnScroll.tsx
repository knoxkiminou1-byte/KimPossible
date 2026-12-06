import { useEffect, useRef, useState } from "react";

export function useRevealOnScroll(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  // Default to true to disable the hide-and-reveal animation
  const [isVisible, setIsVisible] = useState(true);

  return { ref, isVisible };
}
