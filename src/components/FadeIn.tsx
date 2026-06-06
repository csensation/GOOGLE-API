import React, { useState, useEffect, useRef } from 'react';

interface FadeInProps {
  key?: React.Key;
  delayMs?: number;
  durationMs?: number;
  children: React.ReactNode;
  className?: string;
  id?: string;
  trigger?: 'mount' | 'scroll';
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number; // translate distance in px
}

export default function FadeIn({
  delayMs = 0,
  durationMs = 800,
  children,
  className = '',
  id,
  trigger = 'mount',
  direction = 'up',
  distance = 24
}: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (trigger === 'mount') {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delayMs);
      return () => clearTimeout(timer);
    } else {
      // Scroll-triggered viewport visibility using IntersectionObserver
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            // Apply delay if specified
            if (delayMs > 0) {
              setTimeout(() => {
                setIsVisible(true);
              }, delayMs);
            } else {
              setIsVisible(true);
            }
            // Once visible, we can stop observing this target element
            if (elementRef.current) {
              observer.unobserve(elementRef.current);
            }
          }
        },
        {
          root: null, // viewport
          rootMargin: '0px 0px -10% 0px', // trigger slightly before entering fully
          threshold: 0.1 // 10% of element visible
        }
      );

      const cachedRef = elementRef.current;
      if (cachedRef) {
        observer.observe(cachedRef);
      }

      return () => {
        if (cachedRef) {
          observer.unobserve(cachedRef);
        }
      };
    }
  }, [delayMs, trigger]);

  // Translate vectors based on direction
  const getTranslateStyle = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up': return `translate3d(0, ${distance}px, 0)`;
        case 'down': return `translate3d(0, -${distance}px, 0)`;
        case 'left': return `translate3d(${distance}px, 0, 0)`;
        case 'right': return `translate3d(-${distance}px, 0, 0)`;
        case 'none': return 'none';
      }
    }
    return 'translate3d(0, 0, 0)';
  };

  return (
    <div
      id={id}
      ref={elementRef}
      className={`transition-all cubic-bezier(0.16, 1, 0.3, 1) ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      style={{
        transitionDuration: `${durationMs}ms`,
        transform: getTranslateStyle(),
        willChange: 'transform, opacity'
      }}
    >
      {children}
    </div>
  );
}
