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

  // Enhanced green color variations with more diversity
  const greenColors = [
    'rgba(34, 197, 94, 0.8)',    // green-500
    'rgba(21, 128, 61, 0.7)',    // green-700
    'rgba(22, 101, 52, 0.6)',    // green-800
    'rgba(20, 83, 45, 0.9)',     // green-900
    'rgba(5, 150, 105, 0.7)',    // emerald-600
    'rgba(4, 120, 87, 0.8)',     // emerald-700
    'rgba(6, 95, 70, 0.6)',      // emerald-800
    'rgba(16, 185, 129, 0.6)',   // emerald-500
    'rgba(52, 211, 153, 0.5)',   // emerald-400
    'rgba(110, 231, 183, 0.7)',  // emerald-300
    'rgba(34, 197, 94, 0.5)',    // green-500 lighter
    'rgba(74, 222, 128, 0.6)',   // green-400
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const newDots: Dot[] = [];

    // Create fewer dots with larger size variations
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      
      // Create some larger dots (20% chance for large dot)
      const isLarge = Math.random() < 0.2;
      const size = isLarge ? Math.random() * 20 + 15 : Math.random() * 10 + 3;
      
      newDots.push({
        id: i,
        x,
        y,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: size, // Size range from 3-13 for small, 15-35 for large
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

          // Mouse/touch interaction
          const dx = mousePos.current.x - newX;
          const dy = mousePos.current.y - newY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 80) {
            // Push away from mouse/touch
            const force = (80 - distance) / 80;
            const angle = Math.atan2(dy, dx);
            dot.vx -= Math.cos(angle) * force * 2;
            dot.vy -= Math.sin(angle) * force * 2;
          } else {
            // Gradually return to original position
            const returnForce = 0.02;
            dot.vx += (dot.originalX - newX) * returnForce;
            dot.vy += (dot.originalY - newY) * returnForce;
          }

          // Apply friction
          dot.vx *= 0.95;
          dot.vy *= 0.95;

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
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
    >
      {dots.map(dot => (
        <div
          key={dot.id}
          className="absolute rounded-full transition-transform duration-150 ease-out"
          style={{
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            backgroundColor: dot.color,
            transform: `translate(-50%, -50%)`,
          }}
        />
      ))}
    </div>
  );
};

export default InteractiveDots;
