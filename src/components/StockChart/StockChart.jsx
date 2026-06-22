import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StockChart.css';

gsap.registerPlugin(ScrollTrigger);

const generatePoints = (count = 40, min = 20, max = 80) => {
  const points = [];
  let value = min + Math.random() * (max - min);
  for (let i = 0; i < count; i++) {
    value += (Math.random() - 0.45) * 8;
    value = Math.max(min, Math.min(max, value));
    points.push(value);
  }
  return points;
};

const StockChart = React.memo(({ className = '', height = 200 }) => {
  const svgRef = useRef(null);
  const [points] = useState(() => generatePoints());
  const pathRef = useRef(null);
  const fillRef = useRef(null);

  const width = 600;
  const h = height;
  const padding = 10;

  const createPath = () => {
    const stepX = (width - padding * 2) / (points.length - 1);
    let d = '';
    points.forEach((pt, i) => {
      const x = padding + i * stepX;
      const y = h - padding - (pt / 100) * (h - padding * 2);
      d += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    });
    return d;
  };

  const createFillPath = () => {
    const stepX = (width - padding * 2) / (points.length - 1);
    let d = '';
    points.forEach((pt, i) => {
      const x = padding + i * stepX;
      const y = h - padding - (pt / 100) * (h - padding * 2);
      d += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    });
    const lastX = padding + (points.length - 1) * stepX;
    d += ` L ${lastX} ${h} L ${padding} ${h} Z`;
    return d;
  };

  useEffect(() => {
    if (!pathRef.current || !svgRef.current) return;

    const pathLength = pathRef.current.getTotalLength();

    gsap.set(pathRef.current, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });
    gsap.set(fillRef.current, { opacity: 0 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      tl.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power3.inOut',
      }).to(fillRef.current, {
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
      }, '-=0.8');
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className={`stock-chart ${className}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${h}`}
        className="stock-chart__svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          ref={fillRef}
          d={createFillPath()}
          fill="url(#chartGradient)"
          className="stock-chart__fill"
        />
        <path
          ref={pathRef}
          d={createPath()}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stock-chart__line"
        />
      </svg>
    </div>
  );
});

StockChart.displayName = 'StockChart';
export default StockChart;
