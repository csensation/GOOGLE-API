import React, { useEffect, useRef } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxLife: number;
  life: number;
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<TrailParticle[]>([]);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const addParticle = (x: number, y: number) => {
      // Limit total concurrent particles in trail for pristine performance
      if (particlesRef.current.length > 120) {
        particlesRef.current.shift();
      }

      // Generate a tiny, elegant spark particle
      particlesRef.current.push({
        x,
        y,
        // Dynamic tiny spread speed around the cursor
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8 - 0.2, // slight upward float
        size: Math.random() * 2 + 1, // small dust particles
        alpha: 0.6,
        maxLife: Math.random() * 25 + 15, // short lifespan (frames)
        life: 0
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      // Add multiple particles on move to create a beautiful fluid link
      if (hasMoved.current) {
        const dx = x - lastMousePos.current.x;
        const dy = y - lastMousePos.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Interpolate particles if mouse moves too fast, to avoid spaced dots
        const steps = Math.min(Math.floor(distance / 5), 4);
        for (let i = 0; i < steps; i++) {
          const ratio = i / steps;
          const currX = lastMousePos.current.x + dx * ratio;
          const currY = lastMousePos.current.y + dy * ratio;
          addParticle(currX, currY);
        }
      }

      addParticle(x, y);
      lastMousePos.current = { x, y };
      hasMoved.current = true;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const activeParticles: TrailParticle[] = [];

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.life += 1;

        if (p.life < p.maxLife) {
          // Update physics
          p.x += p.vx;
          p.y += p.vy;

          // Gentle deceleration
          p.vx *= 0.96;
          p.vy *= 0.96;

          // Render with fading opacity
          const progress = p.life / p.maxLife;
          const currentAlpha = p.alpha * (1 - progress);

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
          ctx.shadowBlur = p.size > 2 ? 3 : 0;
          ctx.fill();

          activeParticles.push(p);
        }
      }

      particlesRef.current = activeParticles;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      id="cursor-trail-canvas"
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-40 opacity-80"
    />
  );
}
