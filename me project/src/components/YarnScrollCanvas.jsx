import React, { useEffect, useRef } from 'react';

/**
 * Persistent background canvas rendering a 3D-shaded yarn ball that
 * rotates, unwinds its outer wraps, and trails a flowing unraveling
 * yarn strand as the user scrolls down the portfolio.
 */
const YarnScrollCanvas = ({ theme }) => {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const getScrollRatio = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    let targetProgress = getScrollRatio();
    let smoothProgress = targetProgress;
    let prevSmooth = smoothProgress;
    let baseRotation = 0;

    // Pre-generate deterministic wound-thread angles for the yarn ball
    const strandSeeds = Array.from({ length: 42 }, (_, i) => ({
      tilt: (i / 42) * Math.PI + Math.sin(i * 1.7) * 0.25,
      phase: i * 0.618 * Math.PI * 2,
      eccentricity: 0.22 + ((i * 7) % 13) * 0.045,
      thickness: 1.4 + (i % 3) * 0.55,
      hueShift: i % 5,
    }));

    // Floating fiber motes
    const motes = Array.from({ length: 28 }, () => ({
      angle: Math.random() * Math.PI * 2,
      dist: 0.9 + Math.random() * 0.8,
      speed: (Math.random() - 0.5) * 0.004,
      r: Math.random() * 1.6 + 0.6,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      targetProgress = getScrollRatio();
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = (time) => {
      animId = requestAnimationFrame(draw);

      // Smoothly interpolate scroll progress
      smoothProgress += (targetProgress - smoothProgress) * 0.085;
      const scrollDelta = smoothProgress - prevSmooth;
      prevSmooth = smoothProgress;

      // Rotate faster while scrolling, gently idle when still
      baseRotation += 0.0032 + scrollDelta * 9.5;

      const isDark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);

      // Palette based on theme
      const palette = isDark
        ? {
            glowInner: 'rgba(167, 139, 250, 0.22)',
            glowMid: 'rgba(232, 121, 249, 0.09)',
            coreDark: '#1E1035',
            coreMid: '#4C1D95',
            strands: ['#A78BFA', '#C084FC', '#E879F9', '#F59E0B', '#DDD6FE'],
            threadMain: '#C084FC',
            threadHighlight: '#F59E0B',
            knotFill: '#F59E0B',
          }
        : {
            glowInner: 'rgba(124, 58, 237, 0.14)',
            glowMid: 'rgba(217, 119, 6, 0.06)',
            coreDark: '#4C1D95',
            coreMid: '#7C3AED',
            strands: ['#7C3AED', '#6D28D9', '#A855F7', '#D97706', '#9333EA'],
            threadMain: '#7C3AED',
            threadHighlight: '#D97706',
            knotFill: '#D97706',
          };

      // Responsive center position: right-aligned in Hero, smoothly glides toward center-back on scroll
      const isDesktop = width >= 1024;
      const heroCenterX = isDesktop ? width * 0.72 : width * 0.5;
      const centerTargetX = width * 0.5;
      const xBlend = Math.min(1, smoothProgress * 3.5);
      const ballX = heroCenterX + (centerTargetX - heroCenterX) * xBlend;
      const ballY = isDesktop
        ? height * (0.48 - Math.sin(smoothProgress * Math.PI) * 0.05)
        : height * (0.34 + smoothProgress * 0.12);

      // As yarn unravels across the page, ball shrinks subtly (100% -> 68%)
      const baseRadius = isDesktop ? Math.min(width, height) * 0.21 : Math.min(width, height) * 0.23;
      const radius = baseRadius * (1 - smoothProgress * 0.32);

      // Atmospheric aura behind the yarn ball
      const aura = ctx.createRadialGradient(ballX, ballY, radius * 0.2, ballX, ballY, radius * 1.85);
      aura.addColorStop(0, palette.glowInner);
      aura.addColorStop(0.55, palette.glowMid);
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(ballX, ballY, radius * 1.85, 0, Math.PI * 2);
      ctx.fill();

      // Fade opacity subtly below hero so text remains ultra-readable
      const ballAlpha = isDark ? 0.9 - smoothProgress * 0.32 : 0.78 - smoothProgress * 0.34;

      // 1. Draw the Unraveling Yarn Strand first (so it emerges cleanly from behind/tangent of ball)
      const tailLength = (height * 0.45) + smoothProgress * (height * 0.65);
      const waveAmp = 26 + Math.min(60, Math.abs(scrollDelta) * 1400);
      const startX = ballX + Math.cos(baseRotation * 0.8 + 0.6) * (radius * 0.88);
      const startY = ballY + Math.sin(baseRotation * 0.8 + 0.6) * (radius * 0.88);

      ctx.save();
      ctx.globalAlpha = Math.min(0.95, 0.45 + smoothProgress * 0.55);

      const segments = 90;
      const points = [];
      for (let s = 0; s <= segments; s++) {
        const t = s / segments;
        // Ease horizontally across the page as it falls
        const driftX =
          Math.sin(t * Math.PI * (2.5 + smoothProgress * 2.2) + baseRotation * 0.5) * waveAmp * (0.4 + t * 0.8) +
          (width * 0.5 - startX) * Math.pow(t, 1.4) * 0.45;
        const px = startX + driftX;
        const py = startY + t * tailLength;
        points.push({ x: px, y: py, t });
      }

      // Soft shadow/glow under the unraveled strand
      ctx.beginPath();
      points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = isDark ? 'rgba(192, 132, 252, 0.25)' : 'rgba(124, 58, 237, 0.16)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Primary yarn strand
      const strandGrad = ctx.createLinearGradient(startX, startY, startX, startY + tailLength);
      strandGrad.addColorStop(0, palette.threadMain);
      strandGrad.addColorStop(0.6, palette.threadHighlight);
      strandGrad.addColorStop(1, 'rgba(192, 132, 252, 0.15)');

      ctx.beginPath();
      points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = strandGrad;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Twisted ply highlight dashed thread along the strand
      ctx.beginPath();
      points.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x + 1.5, pt.y);
        else ctx.lineTo(pt.x + 1.5, pt.y);
      });
      ctx.setLineDash([5, 7]);
      ctx.lineDashOffset = -smoothProgress * 240;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw stitch knots along the unraveled yarn proportional to scroll
      const knotPositions = [0.22, 0.48, 0.74];
      knotPositions.forEach((kp, idx) => {
        if (smoothProgress > idx * 0.18) {
          const pIdx = Math.floor(kp * segments);
          const pt = points[pIdx];
          if (pt) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4.2, 0, Math.PI * 2);
            ctx.fillStyle = palette.knotFill;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
            ctx.strokeStyle = palette.threadMain;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      ctx.restore();

      // 2. Draw the Yarn Ball Core (3D spherical shading)
      ctx.save();
      ctx.globalAlpha = Math.max(0.28, ballAlpha);

      const sphereGrad = ctx.createRadialGradient(
        ballX - radius * 0.32,
        ballY - radius * 0.32,
        radius * 0.08,
        ballX,
        ballY,
        radius
      );
      sphereGrad.addColorStop(0, isDark ? '#7C3AED' : '#A78BFA');
      sphereGrad.addColorStop(0.55, palette.coreMid);
      sphereGrad.addColorStop(1, palette.coreDark);

      ctx.beginPath();
      ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Clip wound yarn strands inside sphere silhouette
      ctx.save();
      ctx.beginPath();
      ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
      ctx.clip();

      // Unwind outer layers progressively as user scrolls
      const activeLayerRatio = Math.max(0.45, 1 - smoothProgress * 0.42);
      const visibleCount = Math.floor(strandSeeds.length * activeLayerRatio);

      for (let i = 0; i < visibleCount; i++) {
        const seed = strandSeeds[i];
        const depthFactor = i / strandSeeds.length;
        const tilt = seed.tilt + baseRotation * (0.4 + (i % 3) * 0.15);
        const orbitOffset = Math.sin(baseRotation + seed.phase) * radius * 0.22;

        ctx.save();
        ctx.translate(ballX, ballY);
        ctx.rotate(tilt);

        // Draw curved wound strand band across the sphere
        const rx = radius * (0.94 - depthFactor * 0.12);
        const ry = radius * seed.eccentricity;

        ctx.beginPath();
        ctx.ellipse(0, orbitOffset * 0.35, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = palette.strands[seed.hueShift];
        ctx.lineWidth = seed.thickness;
        ctx.globalAlpha = Math.max(0.18, ballAlpha * (0.35 + depthFactor * 0.55));
        ctx.stroke();

        // Highlight ply on top half of strand for tactile fiber texture
        ctx.beginPath();
        ctx.ellipse(0, orbitOffset * 0.35 - 1, rx * 0.98, ry * 0.96, 0, Math.PI * 1.05, Math.PI * 1.95);
        ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.42)';
        ctx.lineWidth = 0.85;
        ctx.stroke();

        ctx.restore();
      }

      // Inner shadow rim to accentuate 3D spherical volume
      const rimGrad = ctx.createRadialGradient(
        ballX - radius * 0.25,
        ballY - radius * 0.25,
        radius * 0.45,
        ballX,
        ballY,
        radius
      );
      rimGrad.addColorStop(0, 'rgba(0,0,0,0)');
      rimGrad.addColorStop(1, isDark ? 'rgba(9, 6, 16, 0.68)' : 'rgba(46, 16, 101, 0.38)');
      ctx.fillStyle = rimGrad;
      ctx.fillRect(ballX - radius, ballY - radius, radius * 2, radius * 2);

      ctx.restore(); // end clip

      // Crisp outer halo ring matching reference globe's atmospheric rim
      ctx.beginPath();
      ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(192, 132, 252, 0.45)' : 'rgba(124, 58, 237, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Orbiting fiber motes
      const tSec = time * 0.001;
      motes.forEach((m) => {
        m.angle += m.speed;
        const mx = ballX + Math.cos(m.angle + baseRotation * 0.2) * (radius * m.dist);
        const my = ballY + Math.sin(m.angle + baseRotation * 0.2) * (radius * m.dist);
        const pulse = 0.25 + ((Math.sin(tSec * 2 + m.twinkle) + 1) / 2) * 0.55;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? `rgba(233, 213, 255, ${pulse})` : `rgba(124, 58, 237, ${pulse * 0.65})`;
        ctx.fill();
      });

      ctx.restore();
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default YarnScrollCanvas;
