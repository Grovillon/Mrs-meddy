"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef } from "react";
import { useStill } from "@/components/meddy/use-frames";
import { cn } from "@/lib/utils";

export function Mascot({
  className,
  size = 560,
  interactive = true,
  priority = true,
}: {
  className?: string;
  size?: number;
  interactive?: boolean;
  priority?: boolean;
}) {
  const prefersReducedMotion = useStill();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!interactive || prefersReducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    mouseY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      ref={ref}
      className={cn("relative w-full select-none", className)}
      style={{ maxWidth: size, aspectRatio: "1 / 1" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient glow */}
      <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-pastel-pink via-pastel-yellow/60 to-pastel-blue/70 blur-2xl opacity-70" />

      <motion.div
        className="absolute inset-0"
        style={
          prefersReducedMotion
            ? undefined
            : { rotate: scrollRotate, y: scrollY, perspective: 800 }
        }
      >
        <motion.div
          className="relative h-full w-full"
          style={
            prefersReducedMotion
              ? undefined
              : { rotateX: tiltX, rotateY: tiltY }
          }
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -14, 0], rotate: [-0.6, 0.6, -0.6] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Portrait */}
          <div className="relative h-full w-full overflow-hidden rounded-full soft-shadow-lg ring-1 ring-black/5">
            <Image
              src="/mascot/mrs-meddy.png"
              alt="Mrs Meddy, smiling warmly while stirring a bowl with her whisk"
              fill
              priority={priority}
              sizes={`${size}px`}
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
