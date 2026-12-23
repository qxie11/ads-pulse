"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface PulseClick {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicks, setClicks] = useState<PulseClick[]>([]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 280, damping: 24 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 24 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("a, button, select, input, textarea")));
    };

    const onDown = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setClicks((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setClicks((prev) => prev.filter((c) => c.id !== id));
      }, 600);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <AnimatePresence>
        {clicks.map((c) => (
          <motion.div
            key={c.id}
            initial={{ scale: 0.4, opacity: 0.85 }}
            animate={{ scale: 2.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{ left: c.x, top: c.y, translateX: "-50%", translateY: "-50%" }}
            className="fixed h-8 w-8 rounded-full border-2 border-accent"
          />
        ))}
      </AnimatePresence>

      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovering ? 1.6 : 1,
          borderColor: hovering ? "#1D4ED8" : "rgba(29, 78, 216, 0.45)",
        }}
        transition={{ duration: 0.15 }}
        className="fixed h-8 w-8 rounded-full border-2"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0.6 : 1 }}
        transition={{ duration: 0.1 }}
        className="fixed h-2 w-2 rounded-full bg-accent"
      />
    </div>
  );
}
