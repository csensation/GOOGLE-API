import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface MagneticTiltCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function MagneticTiltCard({
  children,
  className = '',
  id
}: MagneticTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Track cursor position inside the card from center (-0.5 to +0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring settings for super smooth organic animation feel
  const springConfig = { damping: 20, stiffness: 120, mass: 0.6 };

  // Slight tilt rotation: limit rotation to maximum +/- 8 degrees for clean professional constraint
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  // Gentle magnetic shifting along the x/y planes for interactive playfulness
  const translateX = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);
  const translateY = useSpring(useTransform(y, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Local coordinates of the cursor relative to card boundaries
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Convert to range [-0.5, 0.5] where (0,0) represents card center
    const normalizedX = (mouseX / width) - 0.5;
    const normalizedY = (mouseY / height) - 0.5;

    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-container flex flex-col h-full w-full" style={{ perspective: '1000px' }}>
      <motion.div
        id={id}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative will-change-transform h-full w-full select-none ${className}`}
      >
        <div style={{ transform: 'translateZ(10px)' }} className="h-full w-full">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
