import React, { useEffect, useRef } from 'react';

export default function DriftingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 45; // Sparse, elegant density

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      opacitySpeed: number;
      fadeDirection: number;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Elegant varying sizes (tiny dust grains to subtle bokeh orbs)
        this.size = Math.random() * 2 + 0.5;
        // Extremely slow drifts resembling suspended micro-particles
        this.speedX = (Math.random() - 0.5) * 0.15;
        this.speedY = -Math.random() * 0.12 - 0.04; // Drift subtly upwards
        this.opacity = Math.random() * 0.4 + 0.1;
        this.opacitySpeed = Math.random() * 0.003 + 0.001;
        this.fadeDirection = Math.random() > 0.5 ? 1 : -1;
      }

      update(width: number, height: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        // Reset positions smoothly when leaving boundaries
        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
        }
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;

        // Gentle breathing pulsing opacity
        this.opacity += this.opacitySpeed * this.fadeDirection;
        if (this.opacity >= 0.55) {
          this.fadeDirection = -1;
        } else if (this.opacity <= 0.08) {
          this.fadeDirection = 1;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        context.shadowColor = 'rgba(255, 255, 255, 0.4)';
        context.shadowBlur = this.size > 1.5 ? 4 : 0;
        context.fill();
      }
    }

    const init = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(width, height));
      }
    };

    let resizeTimer: number;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        init();
      }, 250);
    };

    // Initialize dimensions and particles
    init();
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        particle.update(canvas.width, canvas.height);
        particle.draw(ctx);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <canvas
      id="drifting-particles-canvas"
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
    />
  );
}
