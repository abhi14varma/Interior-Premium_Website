"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export function CountUp({ value, delay = 0 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: .8 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, { duration: .9, delay, ease: "easeOut", onUpdate: (latest) => setCount(Math.round(latest)) });
    return () => controls.stop();
  }, [delay, inView, reduceMotion, value]);

  return <span ref={ref} aria-label={`${value}`}>{String(reduceMotion ? value : count).padStart(2, "0")}</span>;
}
