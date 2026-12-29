import { useEffect, useRef } from 'react';
import { CosmicObjects } from './CosmicObjects';

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  isBlueTinted: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const STAR_COUNT = Math.min(200, Math.floor((width * height) / 8500));
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.2 + Math.random() * 0.8,
      radius: 0.5 + Math.random() * 1.4,
      alpha: 0.25 + Math.random() * 0.75,
      twinkleSpeed: 0.008 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      isBlueTinted: Math.random() > 0.72,
    }));

    const shootingStars: ShootingStar[] = [];
    let lastShootingStarTime = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const spawnShootingStar = () => {
      const startX = Math.random() * width * 0.8 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      const angle = Math.PI / 5 + Math.random() * 0.25;
      const speed = 10 + Math.random() * 6;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 70,
        life: 0,
        maxLife: 45 + Math.random() * 20,
      });
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      const parallaxX = (mouse.x - width / 2) * 0.025;
      const parallaxY = (mouse.y - height / 2) * 0.025;

      // Render stars
      for (const star of stars) {
        star.phase += star.twinkleSpeed;
        // Slow upward cosmic drift
        star.y -= 0.06 * star.z;
        if (star.y < -5) {
          star.y = height + 5;
          star.x = Math.random() * width;
        }

        const drawX = (star.x - parallaxX * star.z + width) % width;
        const drawY = (star.y - parallaxY * star.z + height) % height;
        const twinkle = 0.55 + 0.45 * Math.sin(star.phase);
        const opacity = star.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        if (star.isBlueTinted) {
          ctx.fillStyle = `rgba(110, 162, 255, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(235, 243, 255, ${opacity})`;
        }
        ctx.fill();
      }

      // Periodically spawn a shooting star
      if (time - lastShootingStarTime > 3800 + Math.random() * 3200) {
        spawnShootingStar();
        lastShootingStarTime = time;
      }

      // Render shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;

        const progress = s.life / s.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        const norm = Math.hypot(s.vx, s.vy);
        const tailX = s.x - (s.vx / norm) * s.length;
        const tailY = s.y - (s.vy / norm) * s.length;

        const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`);
        grad.addColorStop(0.35, `rgba(44, 103, 237, ${0.75 * fade})`);
        grad.addColorStop(1, 'rgba(44, 103, 237, 0)');

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.stroke();

        if (s.life >= s.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030408]">
      {/* Deep cosmic blue radial atmospheres (no purple/violet) */}
      <div
        className="animate-pulse-slow absolute -top-48 left-1/2 h-[620px] w-[860px] -translate-x-1/2 rounded-full opacity-55 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(44,103,237,0.22) 0%, rgba(15,35,85,0.08) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute bottom-[-18%] right-[-10%] h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(44,103,237,0.18) 0%, rgba(10,25,60,0.05) 60%, transparent 80%)',
        }}
      />
      <div
        className="absolute top-[42%] left-[-12%] h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(44,103,237,0.16) 0%, transparent 70%)',
        }}
      />

      {/* Interactive starfield & shooting stars canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Floating astronaut & planets */}
      <CosmicObjects />
    </div>
  );
}
