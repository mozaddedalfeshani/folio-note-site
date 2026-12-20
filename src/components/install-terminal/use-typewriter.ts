import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const typingDelayMs = 28;

export function useTypewriter(text: string) {
  const prefersReducedMotion = useReducedMotion();
  const [typedLength, setTypedLength] = useState(0);
  const isComplete = prefersReducedMotion || typedLength === Infinity;

  useEffect(() => {
    if (isComplete) return;
    const timer = setInterval(() => {
      setTypedLength((length) => (length + 1 >= text.length ? Infinity : length + 1));
    }, typingDelayMs);
    return () => clearInterval(timer);
  }, [isComplete, text]);

  return {
    visibleText: isComplete ? text : text.slice(0, typedLength),
    isComplete,
  };
}
