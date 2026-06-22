import React, { useRef, useEffect, useCallback, useState } from 'react';
import gsap from 'gsap';
import { EASE } from '../../utils/constants';
import './InfiniteCarousel.css';

const InfiniteCarousel = ({ items = [], direction = 'left', speed = 1 }) => {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  /* Duplicate items for seamless loop */
  const duplicatedItems = [...items, ...items];

  const setupAnimation = useCallback(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    /* Calculate total width of one set of items */
    const cards = track.querySelectorAll('.infinite-carousel__card');
    const halfCount = items.length;
    let setWidth = 0;

    for (let i = 0; i < halfCount; i++) {
      const card = cards[i];
      if (card) {
        const style = window.getComputedStyle(card);
        const marginRight = parseFloat(style.marginRight) || 0;
        setWidth += card.offsetWidth + marginRight;
      }
    }

    /* Add gap width */
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    setWidth += gap * halfCount;

    const dur = setWidth / (50 * speed);
    const xTarget = direction === 'left' ? -setWidth : setWidth;

    /* Set initial position for right-direction */
    if (direction === 'right') {
      gsap.set(track, { x: -setWidth });
    }

    tweenRef.current = gsap.to(track, {
      x: direction === 'left' ? `-=${setWidth}` : `+=${setWidth}`,
      duration: dur,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => {
          const val = parseFloat(x);
          if (direction === 'left') {
            return val % setWidth;
          }
          return (val % setWidth) - setWidth;
        }),
      },
    });
  }, [items, direction, speed]);

  useEffect(() => {
    setupAnimation();

    return () => {
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [setupAnimation]);

  /* Speed control on hover */
  useEffect(() => {
    if (!tweenRef.current) return;

    gsap.to(tweenRef.current, {
      timeScale: isHovered ? 0.3 : 1,
      duration: 0.5,
      ease: EASE.smooth,
    });
  }, [isHovered]);

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => setIsHovered(false), []);

  if (items.length === 0) return null;

  return (
    <div
      className="infinite-carousel"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="infinite-carousel__track" ref={trackRef}>
        {duplicatedItems.map((item, index) => {
          const isCustomElement = React.isValidElement(item);
          if (isCustomElement) {
            return (
              <div className="infinite-carousel__card infinite-carousel__card--custom" key={`custom-${index}`}>
                {item}
              </div>
            );
          }
          return (
            <div className="infinite-carousel__card" key={`${item.title || index}-${index}`}>
              <div className="infinite-carousel__image-wrap">
                <img
                  className="infinite-carousel__image"
                  src={item.image}
                  alt={item.title || ''}
                  loading="lazy"
                />
              </div>
              <div className="infinite-carousel__content">
                <h3 className="infinite-carousel__title">{item.title}</h3>
                <p className="infinite-carousel__description">{item.description}</p>
                <span className="infinite-carousel__cta">
                  Learn More
                  <span className="infinite-carousel__cta-arrow">→</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfiniteCarousel;
