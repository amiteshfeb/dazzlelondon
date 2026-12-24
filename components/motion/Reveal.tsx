'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';
import { DEFAULT_VIEWPORT, EASE_OUT } from './MotionProvider';

export interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.55,
  y = 20,
  x = 0,
  scale = 1,
  immediate = false,
  viewport = DEFAULT_VIEWPORT,
  ...rest
}: RevealProps) {
  const initial = { opacity: 0, y, x, scale };
  const target = { opacity: 1, y: 0, x: 0, scale: 1 };
  const transition = {
    duration,
    delay,
    ease: EASE_OUT,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={viewport}
      transition={transition}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
