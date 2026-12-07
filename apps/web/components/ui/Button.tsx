import type { ReactNode } from 'react';
import { TransitionLink } from '@/components/motion/PageTransition';

type Variant = 'ink' | 'paper' | 'outline';

interface ButtonProps {
  href?: string;
  label: string;
  icon?: 'plus' | 'arrow';
  variant?: Variant;
  pill?: boolean;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
  /** pass-through for data-* / aria-* attributes */
  [key: `data-${string}`]: string | boolean | undefined;
  'aria-label'?: string;
}

const variantClass: Record<Variant, string> = {
  ink: '',
  paper: 'btn-paper',
  outline: 'btn-outline',
};

/** Primary button with the text-swap + rotating "+" hover (MOTION-SPEC §2.4). */
export function Button({
  href,
  label,
  icon = 'plus',
  variant = 'ink',
  pill = false,
  className = '',
  onClick,
  ...rest
}: ButtonProps) {
  const cls = `btn ${variantClass[variant]} ${pill ? 'btn-pill' : ''} ${className}`;
  const inner = (
    <>
      <span className="btn-label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      <span className="btn-icon" aria-hidden="true">
        {icon === 'plus' ? (
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M6 0v12M0 6h12" />
          </svg>
        ) : (
          <svg
            width="14"
            height="12"
            viewBox="0 0 14 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M0 6h12M7.5 1 12.5 6l-5 5" />
          </svg>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <TransitionLink href={href} className={cls} {...rest}>
        {inner}
      </TransitionLink>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {inner}
    </button>
  );
}
