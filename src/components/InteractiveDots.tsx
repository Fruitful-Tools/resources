import React, { useEffect, useRef, useState } from 'react';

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

const InteractiveDots = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<Dot[]>([]);
  const animationRef = useRef<number>();
  const mousePos = useRef({ x: 0, y: 0 });

  // Updated color palette with better harmony
  const greenColors = [
    'bg-emerald-400',
    'bg-emerald-200',
    'bg-emerald-300',
    'bg-green-300',
    'bg-green-200',
    'bg-lime-300',
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const newDots: Dot[] = [];

    // Create 12 dots with initial movement
    for (let i = 0; i < 12; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      
      // Varied sizes with some larger dots
      const isLarge = Math.random() < 0.3; // 30% chance for larger dots
      const size = isLarge ? Math.random() * 8 + 12 : Math.random() * 6 + 6;
      
      // Give initial velocity for movement on load
      const initialSpeed = 2;
      const angle = Math.random() * Math.PI * 2;
      
      newDots.push({
        id: i,
        x,
        y,
        vx: Math.cos(angle) * initialSpeed * (0.5 + Math.random() * 0.5),
        vy: Math.sin(angle) * initialSpeed * (0.5 + Math.random() * 0.5),
        size: size,
        color: greenColors[Math.floor(Math.random() * greenColors.length)],
        originalX: x,
        originalY: y,
      });
    }

    setDots(newDots);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const rect = container.getBoundingClientRect();
      const touch = e.touches[0];
      mousePos.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  useEffect(() => {
    const animate = () => {
      setDots(prevDots => {
        const container = containerRef.current;
        if (!container) return prevDots;

        const rect = container.getBoundingClientRect();
        
        return prevDots.map(dot => {
          let newX = dot.x + dot.vx;
          let newY = dot.y + dot.vy;

          // Bounce off walls
          if (newX <= 0 || newX >= rect.width) dot.vx *= -1;
          if (newY <= 0 || newY >= rect.height) dot.vy *= -1;

          // Keep within bounds
          newX = Math.max(0, Math.min(rect.width, newX));
          newY = Math.max(0, Math.min(rect.height, newY));

          // Mouse/touch interaction with hover effect
          const dx = mousePos.current.x - newX;
          const dy = mousePos.current.y - newY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 100) {
            // Push away from mouse/touch
            const force = (100 - distance) / 100;
            const angle = Math.atan2(dy, dx);
            dot.vx -= Math.cos(angle) * force * 1.5;
            dot.vy -= Math.sin(angle) * force * 1.5;
          } else {
            // Gradually return to original position
            const returnForce = 0.01;
            dot.vx += (dot.originalX - newX) * returnForce;
            dot.vy += (dot.originalY - newY) * returnForce;
          }

          // Apply friction
          dot.vx *= 0.98;
          dot.vy *= 0.98;

          return {
            ...dot,
            x: newX,
            y: newY,
          };
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <>
      {dots.map(dot => (
        <div
          key={dot.id}
          className={`absolute ${dot.color} rounded-full opacity-60 transition-transform duration-200 cursor-pointer hover:scale-110`}
          style={{
            left: `${(dot.x / (containerRef.current?.getBoundingClientRect().width || 1)) * 100}%`,
            top: `${(dot.y / (containerRef.current?.getBoundingClientRect().height || 1)) * 100}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            willChange: 'transform',
          }}
        />
      ))}
      <div ref={containerRef} className="absolute inset-0" />
    </>
  );
};

export default InteractiveDots;
