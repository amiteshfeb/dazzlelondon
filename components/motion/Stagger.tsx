'use client';

import { motion, type HTMLMotionProps, type Variants } from 'motion/react';
import type { ReactNode } from 'react';
import { DEFAULT_VIEWPORT, EASE_OUT } from './MotionProvider';

export interface StaggerProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function Stagger({
  children,
  staggerDelay = 0.08,
  delayChildren = 0,
  immediate = false,
  viewport = DEFAULT_VIEWPORT,
  ...rest
}: StaggerProps) {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  y?: number;
  x?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  y = 18,
  x = 0,
  duration = 0.5,
  ...rest
}: StaggerItemProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y, x },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        ease: EASE_OUT,
      },
    },
  };

  return (
    <motion.div variants={variants} {...rest}>
      {children}
    </motion.div>
  );
}
