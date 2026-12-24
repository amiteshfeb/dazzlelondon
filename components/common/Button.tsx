import Link from 'next/link';
import type React from 'react';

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
        ? { width: 13, height: 13 }
        : { width: 14, height: 14 }
  );

  const arrowSrc = isLinkVariant
    ? '/assets/figma-learn-arrow.svg'
    : '/assets/figma-btn-arrow.svg';

  const content = (
    <>
      {children}
      {showArrow && (
        <img
          src={arrowSrc}
          alt=""
          width={resolvedArrowSize.width}
          height={resolvedArrowSize.height}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (typeof href === 'string') {
    if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
      const isHttp = EXTERNAL_HTTP_RE.test(href);
      return (
        <a
          href={href}
          className={classes}
          onClick={disabled ? (e) => e.preventDefault() : onClick}
          aria-label={ariaLabel}
          aria-disabled={disabled || undefined}
          target={isHttp ? '_blank' : undefined}
          rel={isHttp ? 'noopener noreferrer' : undefined}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
