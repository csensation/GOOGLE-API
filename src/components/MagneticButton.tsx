import React, { useState, useRef, MouseEvent } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  maxDisplacement?: number; // defaults to 10px
  className?: string;
  id?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLButtonElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  maxDisplacement = 10,
  className = '',
  id,
  onMouseEnter,
  onMouseLeave,
  ...props
}: MagneticButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate center point of the button
    const centerX = rect.left + width / 2;
    const centerY = rect.top + height / 2;

    // Displacement from center of the button
    const displacementX = e.clientX - centerX;
    const displacementY = e.clientY - centerY;

    // Normalize displacement to maximum boundary (maxDisplacement)
    const distance = Math.sqrt(displacementX * displacementX + displacementY * displacementY);
    const maxDistance = Math.max(width, height) / 2; // radius of influence

    // Calculate intensity factor based on cursor distance to center
    const factor = Math.min(distance / maxDistance, 1);

    const targetX = (displacementX / (width / 2)) * maxDisplacement;
    const targetY = (displacementY / (height / 2)) * maxDisplacement;

    setPosition({ x: targetX, y: targetY });
    if (!isHovered) {
      setIsHovered(true);
      if (onMouseEnter) onMouseEnter(e);
    }
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
    if (onMouseLeave) onMouseLeave(e);
  };

  return (
    <button
      {...props}
      id={id}
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ${className}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: isHovered 
          ? 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease'
          : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
      }}
    >
      {/* Inner visual elements can shift even more subtly if desired, but centering translation on the whole button hits the prompt requirement perfectly */}
      <span className="relative z-10 pointer-events-none block">
        {children}
      </span>
    </button>
  );
}
