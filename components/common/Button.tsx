'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type React from 'react';
import { EASE_OUT } from '@/components/motion';

export type ButtonVariant = 'primary' | 'outline' | 'outline-dark' | 'link';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  showArrow?: boolean;
  arrowSize?: { width: number; height: number };
  fullWidth?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  disabled?: boolean;
  ariaLabel?: string;
}

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

const MotionLink = motion.create(Link);

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  showArrow = false,
  arrowSize,
  fullWidth = false,
  className,
  type = 'button',
  onClick,
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const isLinkVariant = variant === 'link';

  const classes = [
    isLinkVariant ? 'card-link' : `btn btn--${variant}`,
    !isLinkVariant && size === 'sm' ? 'btn--sm' : '',
    !isLinkVariant && fullWidth ? 'btn--full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const resolvedArrowSize = arrowSize ?? (
    isLinkVariant
      ? { width: 14, height: 14 }
      : size === 'sm'
        ? { width: 14, height: 14 }
        : { width: 18, height: 18 }
  );

  const content = (
    <>
      {children}
      {showArrow && (
        <svg
          width={resolvedArrowSize.width}
          height={resolvedArrowSize.height}
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
            stroke="currentColor"
            strokeWidth="1.275"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );

  const motionProps = disabled
    ? {}
    : {
        whileHover: isLinkVariant ? { x: 2 } : { y: -1 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.16, ease: EASE_OUT },
      };

  if (typeof href === 'string') {
    if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
      const isHttp = EXTERNAL_HTTP_RE.test(href);
      return (
        <motion.a
          href={href}
          className={classes}
          onClick={disabled ? (e) => e.preventDefault() : onClick}
          aria-label={ariaLabel}
          aria-disabled={disabled || undefined}
          target={isHttp ? '_blank' : undefined}
          rel={isHttp ? 'noopener noreferrer' : undefined}
          {...motionProps}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <MotionLink
        href={href}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        {...motionProps}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
