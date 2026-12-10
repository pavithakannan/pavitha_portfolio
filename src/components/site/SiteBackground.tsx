import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/** Fixed ambient layer: grid, drifting orbs and a soft glow that follows the mouse. */
export function SiteBackground() {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const x = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });
  const y = useSpring(useMotionValue(-600), { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setFinePointer(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 260);
      y.set(e.clientY - 260);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute -top-40 -left-32 size-[34rem] animate-drift rounded-full bg-primary/15 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 size-[36rem] animate-drift rounded-full bg-accent/15 blur-[130px] [animation-delay:-6s]" />
      <div className="absolute -bottom-52 left-1/3 size-[30rem] animate-drift rounded-full bg-glow-blue/10 blur-[120px] [animation-delay:-11s]" />
      {finePointer ? (
        <motion.div
          style={{ x, y }}
          className="absolute top-0 left-0 size-[520px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_65%)]"
        />
      ) : null}
    </div>
  );
}
