'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from 'motion/react';
import { useRef, type ReactNode } from 'react';

export interface Scroll3DProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  rotateX?: number;
  y?: number;
  scale?: number;
  perspective?: number;
}

export function Scroll3D({
  children,
  rotateX = 8,
  y = 32,
  scale = 0.96,
  perspective = 1200,
  className,
  style,
  ...rest
}: Scroll3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const mappedRotateX = useTransform(smoothProgress, [0, 1], [rotateX, 0]);
  const mappedY = useTransform(smoothProgress, [0, 1], [y, 0]);
  const mappedScale = useTransform(smoothProgress, [0, 1], [scale, 1]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        perspective,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        className={className}
        style={{
          ...style,
          rotateX: mappedRotateX,
          y: mappedY,
          scale: mappedScale,
          transformStyle: 'preserve-3d',
        }}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  );
}
