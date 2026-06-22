import React, { useCallback } from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';
import { createRipple } from '../../utils/animations';
import './MagneticButton.css';

const ArrowIcon = () => (
  <span className="magnetic-btn__arrow">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  </span>
);

const MagneticButton = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  showArrow = true,
  ...rest
}) => {
  const magneticRef = useMagnetic({ strength: 0.25, ease: 0.35 });

  const handleClick = useCallback((e) => {
    if (magneticRef.current) {
      createRipple(e, magneticRef.current);
    }
    onClick?.(e);
  }, [onClick, magneticRef]);

  const classes = [
    'magnetic-btn',
    `magnetic-btn--${variant}`,
    `magnetic-btn--${size}`,
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <span className="magnetic-btn__content">
      {children}
      {showArrow && <ArrowIcon />}
    </span>
  );

  if (href) {
    return (
      <a
        ref={magneticRef}
        className={classes}
        href={href}
        onClick={handleClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={magneticRef}
      className={classes}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </button>
  );
};

export default React.memo(MagneticButton);
