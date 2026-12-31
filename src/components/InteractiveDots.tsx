import { useEffect, useRef, useState } from 'react';

interface Dot {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  originalX: number;
  originalY: number;
}

const DOT_COLORS = [
  'bg-emerald-400',
  'bg-emerald-200',
  'bg-emerald-300',
  'bg-green-300',
  'bg-green-200',
  'bg-lime-300',
];

const InteractiveDots = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<Dot[]>([]);
  const animationRef = useRef<number | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const newDots: Dot[] = [];

    for (let i = 0; i < 12; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      const isLarge = Math.random() < 0.3;
      const size = isLarge ? Math.random() * 8 + 12 : Math.random() * 6 + 6;
      const initialSpeed = 2;
      const angle = Math.random() * Math.PI * 2;

      newDots.push({
        id: i,
        x,
        y,
        vx: Math.cos(angle) * initialSpeed * (0.5 + Math.random() * 0.5),
        vy: Math.sin(angle) * initialSpeed * (0.5 + Math.random() * 0.5),
        size,
        color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
        originalX: x,
        originalY: y,
      });
    }

    setDots(newDots);

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const handleTouchMove = (event: TouchEvent) => {
      const rect = container.getBoundingClientRect();
      const touch = event.touches[0];
      if (!touch) return;
      mousePos.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animate = () => {
      setDots((previousDots) => {
        const container = containerRef.current;
        if (!container) return previousDots;

        const rect = container.getBoundingClientRect();

        return previousDots.map((dot) => {
          let newX = dot.x + dot.vx;
          let newY = dot.y + dot.vy;
          const nextDot = { ...dot };

          if (newX <= 0 || newX >= rect.width) nextDot.vx *= -1;
          if (newY <= 0 || newY >= rect.height) nextDot.vy *= -1;

          newX = Math.max(0, Math.min(rect.width, newX));
          newY = Math.max(0, Math.min(rect.height, newY));

          const dx = mousePos.current.x - newX;
          const dy = mousePos.current.y - newY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            const force = (100 - distance) / 100;
            const angle = Math.atan2(dy, dx);
            nextDot.vx -= Math.cos(angle) * force * 1.5;
            nextDot.vy -= Math.sin(angle) * force * 1.5;
          } else {
            const returnForce = 0.01;
            nextDot.vx += (dot.originalX - newX) * returnForce;
            nextDot.vy += (dot.originalY - newY) * returnForce;
          }

          nextDot.vx *= 0.98;
          nextDot.vy *= 0.98;

          return { ...nextDot, x: newX, y: newY };
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <>
      {dots.map((dot) => (
        <div
          key={dot.id}
          aria-hidden="true"
          className={`pointer-events-none absolute ${dot.color} rounded-full opacity-60 transition-transform duration-200`}
          style={{
            left: `${dot.x}px`,
            top: `${dot.y}px`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            willChange: 'transform',
          }}
        />
      ))}
      <div ref={containerRef} aria-hidden="true" className="absolute inset-0" />
    </>
  );
};

export default InteractiveDots;
