import React from 'react';
import { useCounter } from '../../hooks/useCounter';
import './AnimatedCounter.css';

const AnimatedCounter = ({
  end = 100,
  prefix = '',
  suffix = '',
  decimals = 0,
  label = '',
  center = false,
  className = '',
}) => {
  const { ref, displayValue } = useCounter({
    end,
    prefix,
    suffix,
    decimals,
  });

  const classes = [
    'animated-counter',
    center ? 'animated-counter--center' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} ref={ref}>
      <span className="animated-counter__value">
        {displayValue}
      </span>
      {label && (
        <>
          <div className="animated-counter__divider" />
          <span className="animated-counter__label">{label}</span>
        </>
      )}
    </div>
  );
};

export default React.memo(AnimatedCounter);
