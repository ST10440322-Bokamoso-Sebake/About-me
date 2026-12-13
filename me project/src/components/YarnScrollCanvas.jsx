import React, { useEffect, useRef } from 'react';

/**
 * Editorial scroll-driven canvas illustration:
 * A chaotic tangled loop of yarn is progressively untangled and pulled
 * into a single clean strand by an illustrated figure as the user scrolls.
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
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const getScrollRatio = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    let targetProgress = getScrollRatio();
    let smoothProgress = targetProgress;
    let prevSmooth = smoothProgress;

    const onScroll = () => {
      targetProgress = getScrollRatio();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Precomputed organic tangle loop descriptors (normalized around 0,0)
    const tangleLoops = [
      { ax: -0.95, ay: -0.3, cx1: -0.4, cy1: -1.15, cx2: 0.95, cy2: -1.0, bx: 0.82, by: -0.15 },
      { ax: 0.82, ay: -0.15, cx1: 0.68, cy1: 0.85, cx2: -0.85, cy2: 1.05, bx: -0.78, by: 0.25 },
      { ax: -0.78, ay: 0.25, cx1: -0.65, cy1: -0.65, cx2: 0.4, cy2: -0.95, bx: 0.98, by: -0.42 },
      { ax: 0.98, ay: -0.42, cx1: 1.18, cy1: 0.35, cx2: 0.1, cy2: 1.15, bx: -0.48, by: 0.78 },
      { ax: -0.48, ay: 0.78, cx1: -1.1, cy1: 0.45, cx2: -1.05, cy2: -0.75, bx: -0.15, by: -0.85 },
      { ax: -0.15, ay: -0.85, cx1: 0.65, cy1: -0.92, cx2: 1.05, cy2: 0.05, bx: 0.52, by: 0.68 },
      { ax: 0.52, ay: 0.68, cx1: -0.1, cy1: 1.1, cx2: -0.95, cy2: 0.45, bx: -0.58, by: -0.38 },
      { ax: -0.58, ay: -0.38, cx1: -0.15, cy1: -0.95, cx2: 0.85, cy2: -0.45, bx: 0.65, by: 0.28 },
      { ax: 0.65, ay: 0.28, cx1: 0.42, cy1: 0.92, cx2: -0.48, cy2: 0.82, bx: -0.85, by: -0.02 },
      { ax: -0.85, ay: -0.02, cx1: -0.95, cy1: -0.65, cx2: 0.25, cy2: -0.55, bx: 0.38, by: -0.05 },
      { ax: 0.38, ay: -0.05, cx1: 0.88, cy1: 0.45, cx2: -0.05, cy2: 0.88, bx: -0.35, by: 0.45 },
      { ax: -0.35, ay: 0.45, cx1: -0.65, cy1: 0.02, cx2: 0.15, cy2: -0.75, bx: 0.72, by: -0.65 },
      { ax: 0.72, ay: -0.65, cx1: 1.12, cy1: -0.25, cx2: 0.9, cy2: 0.72, bx: 0.12, by: 0.92 },
      { ax: 0.12, ay: 0.92, cx1: -0.6, cy1: 1.0, cx2: -0.92, cy2: -0.15, bx: -0.22, by: -0.45 },
    ];

    // Floating stars & pill dashes around the scene (like the reference illustration)
    const accents = [
      { type: 'star', ox: -1.42, oy: -0.75, size: 11, phase: 0.2 },
      { type: 'star', ox: -1.1, oy: -0.95, size: 16, phase: 1.1 },
      { type: 'star', ox: -1.52, oy: -0.18, size: 10, phase: 2.3 },
      { type: 'star', ox: -0.42, oy: 0.88, size: 10, phase: 3.1 },
      { type: 'star', ox: -0.32, oy: 1.12, size: 14, phase: 0.8 },
      { type: 'dash', ox: -1.25, oy: -0.55, angle: 0.55, len: 24, phase: 1.4 },
      { type: 'dash', ox: -0.7, oy: -1.05, angle: 0.95, len: 28, phase: 2.1 },
      { type: 'dash', ox: -1.6, oy: 0.22, angle: 0.1, len: 20, phase: 0.5 },
      { type: 'dash', ox: -0.35, oy: -1.12, angle: 1.35, len: 14, phase: 2.8 },
    ];

    const drawStar = (x, y, outerR, color) => {
      const innerR = outerR * 0.48;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    /**
     * Draws a flat editorial character pulling the yarn strand.
     * Returns the exact (handX, handY) coordinates where the yarn passes through their grip.
     */
    const drawPuller = (x, y, scale, leanAngle, isDark) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const suitColor = isDark ? '#5B7CFA' : '#4C1D95';
      const suitShade = isDark ? '#3B5BDB' : '#3B0764';
      const shirtColor = isDark ? '#F5F3FF' : '#FFFFFF';
      const skinColor = '#E08E6D';
      const shoeColor = isDark ? '#D97757' : '#C2410C';
      const hairColor = isDark ? '#F5F3FF' : '#1E1B4B';

      // Subtle lean into the pull as user scrolls
      ctx.rotate(leanAngle);

      // Back leg
      ctx.fillStyle = suitShade;
      ctx.beginPath();
      ctx.moveTo(-14, 22);
      ctx.lineTo(-28, 78);
      ctx.lineTo(-14, 80);
      ctx.lineTo(2, 26);
      ctx.closePath();
      ctx.fill();

      // Front leg
      ctx.fillStyle = suitColor;
      ctx.beginPath();
      ctx.moveTo(-4, 22);
      ctx.lineTo(14, 78);
      ctx.lineTo(28, 75);
      ctx.lineTo(12, 22);
      ctx.closePath();
      ctx.fill();

      // Shoes
      ctx.fillStyle = shoeColor;
      ctx.beginPath();
      ctx.roundRect(-34, 77, 22, 9, 4);
      ctx.roundRect(12, 74, 23, 9, 4);
      ctx.fill();

      // Shoe soles
      ctx.fillStyle = shirtColor;
      ctx.fillRect(-34, 84, 22, 3);
      ctx.fillRect(12, 81, 23, 3);

      // Jacket torso
      ctx.fillStyle = suitColor;
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.quadraticCurveTo(-24, 0, -20, 26);
      ctx.lineTo(18, 26);
      ctx.quadraticCurveTo(22, -4, 14, -32);
      ctx.closePath();
      ctx.fill();

      // Inner shirt V
      ctx.fillStyle = shirtColor;
      ctx.beginPath();
      ctx.moveTo(-6, -32);
      ctx.lineTo(7, -32);
      ctx.lineTo(1, -4);
      ctx.closePath();
      ctx.fill();

      // Neck & Head
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.arc(-1, -44, 10, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.arc(-3, -49, 9.5, Math.PI * 0.9, Math.PI * 2.15);
      ctx.fill();

      // Back arm reaching toward the yarn
      ctx.strokeStyle = suitShade;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, -22);
      ctx.quadraticCurveTo(18, -16, 40, -26);
      ctx.stroke();

      // Front arm pulling strand
      ctx.strokeStyle = suitColor;
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(6, -24);
      ctx.quadraticCurveTo(24, -10, 44, -22);
      ctx.stroke();

      // White shirt cuffs
      ctx.strokeStyle = shirtColor;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(35, -24);
      ctx.lineTo(42, -25);
      ctx.stroke();

      // Hands gripping yarn
      const localHandX = 48;
      const localHandY = -26;
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.arc(localHandX, localHandY, 6.5, 0, Math.PI * 2);
      ctx.arc(localHandX - 4, localHandY + 12, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Transform local grip coordinates back to screen space
      const cos = Math.cos(leanAngle);
      const sin = Math.sin(leanAngle);
      const gx = 48 * scale;
      const gy = -26 * scale;
      return {
        handX: x + gx * cos - gy * sin,
        handY: y + gx * sin + gy * cos,
      };
    };

    const draw = (time) => {
      animId = requestAnimationFrame(draw);

      smoothProgress += (targetProgress - smoothProgress) * 0.08;
      const scrollDelta = smoothProgress - prevSmooth;
      prevSmooth = smoothProgress;

      const t = time * 0.001;
      const isDark = themeRef.current === 'dark';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const yarnColor = isDark ? '#F8F7FF' : '#4C1D95';
      const yarnGlow = isDark ? 'rgba(192, 132, 252, 0.35)' : 'rgba(124, 58, 237, 0.16)';
      const starColor = isDark ? '#F59E0B' : '#D97706';
      const dashColor = isDark ? 'rgba(245, 243, 255, 0.82)' : 'rgba(124, 58, 237, 0.42)';

      // Position & Scale: Prominent in Hero right side, gently softens & widens on scroll
      const baseAlpha = isDesktop
        ? Math.max(0.24, 0.95 - smoothProgress * 0.65)
        : Math.max(0.18, 0.7 - smoothProgress * 0.48);

      const tangleCenterX = isDesktop
        ? width * (0.83 + smoothProgress * 0.03)
        : width * 0.72;
      const tangleCenterY = isDesktop
        ? height * (0.48 - smoothProgress * 0.04)
        : height * 0.31;

      const baseScale = isDesktop ? Math.min(width * 0.15, 195) : Math.min(width * 0.22, 115);
      // As user scrolls, the chaotic tangle unwinds and shrinks from 100% -> 34%
      const tangleScale = baseScale * (1 - smoothProgress * 0.66);
      const tensionJitter = Math.min(18, Math.abs(scrollDelta) * 900);

      // Character pulls further left / down-left as scroll increases
      const pullerX = isDesktop
        ? width * (0.58 - smoothProgress * 0.12)
        : width * (0.28 - smoothProgress * 0.05);
      const pullerY = isDesktop
        ? height * (0.54 + smoothProgress * 0.06)
        : height * (0.37 + smoothProgress * 0.08);
      const pullerScale = isDesktop ? Math.min(width / 1280, 1.08) : 0.68;
      const leanAngle = -0.06 - smoothProgress * 0.22 - Math.min(0.12, Math.abs(scrollDelta) * 4);

      ctx.globalAlpha = baseAlpha;

      // 1. Floating stars & dashes around the tangle/puller
      accents.forEach((acc) => {
        const bobY = Math.sin(t * 1.4 + acc.phase) * 5;
        const ax = tangleCenterX + acc.ox * baseScale;
        const ay = tangleCenterY + acc.oy * baseScale + bobY;
        if (acc.type === 'star') {
          drawStar(ax, ay, acc.size * (isDesktop ? 1 : 0.7), starColor);
        } else {
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(acc.angle);
          ctx.strokeStyle = dashColor;
          ctx.lineWidth = isDesktop ? 5 : 3.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-acc.len * 0.5, 0);
          ctx.lineTo(acc.len * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        }
      });

      // 2. Draw the Unraveling Chaotic Yarn Tangle (loops disappear sequentially as scroll progresses)
      const activeLoopCount = Math.max(3, Math.round(tangleLoops.length * (1 - smoothProgress * 0.78)));
      const lineW = isDesktop ? 5.2 : 3.6;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Subtle glow pass
      ctx.strokeStyle = yarnGlow;
      ctx.lineWidth = lineW + 6;
      for (let i = 0; i < activeLoopCount; i++) {
        const lp = tangleLoops[i];
        const wobble = Math.sin(t * 1.5 + i) * (2.5 + tensionJitter);
        ctx.beginPath();
        ctx.moveTo(tangleCenterX + lp.ax * tangleScale, tangleCenterY + lp.ay * tangleScale);
        ctx.bezierCurveTo(
          tangleCenterX + lp.cx1 * tangleScale + wobble,
          tangleCenterY + lp.cy1 * tangleScale - wobble,
          tangleCenterX + lp.cx2 * tangleScale - wobble,
          tangleCenterY + lp.cy2 * tangleScale + wobble,
          tangleCenterX + lp.bx * tangleScale,
          tangleCenterY + lp.by * tangleScale
        );
        ctx.stroke();
      }

      // Crisp primary yarn loop pass
      ctx.strokeStyle = yarnColor;
      ctx.lineWidth = lineW;
      for (let i = 0; i < activeLoopCount; i++) {
        const lp = tangleLoops[i];
        const wobble = Math.sin(t * 1.5 + i) * (2.5 + tensionJitter);
        ctx.beginPath();
        ctx.moveTo(tangleCenterX + lp.ax * tangleScale, tangleCenterY + lp.ay * tangleScale);
        ctx.bezierCurveTo(
          tangleCenterX + lp.cx1 * tangleScale + wobble,
          tangleCenterY + lp.cy1 * tangleScale - wobble,
          tangleCenterX + lp.cx2 * tangleScale - wobble,
          tangleCenterY + lp.cy2 * tangleScale + wobble,
          tangleCenterX + lp.bx * tangleScale,
          tangleCenterY + lp.by * tangleScale
        );
        ctx.stroke();
      }
      ctx.restore();

      // 3. Draw the Character Pulling the Strand
      const { handX, handY } = drawPuller(pullerX, pullerY, pullerScale, leanAngle, isDark);

      // 4. Draw the Single Untangled Strand from the Tangle -> Through Hands -> Trailing Down on Scroll
      const anchorLoop = tangleLoops[Math.max(0, activeLoopCount - 1)];
      const tangleExitX = tangleCenterX + anchorLoop.ax * tangleScale;
      const tangleExitY = tangleCenterY + anchorLoop.ay * tangleScale;

      // Slack decreases as scroll increases (pulls taut!)
      const slack = (1 - smoothProgress) * 34;

      ctx.save();
      ctx.lineCap = 'round';

      // Glow under pulled strand
      ctx.strokeStyle = yarnGlow;
      ctx.lineWidth = lineW + 6;
      ctx.beginPath();
      ctx.moveTo(tangleExitX, tangleExitY);
      ctx.quadraticCurveTo(
        (tangleExitX + handX) * 0.5,
        (tangleExitY + handY) * 0.5 - slack,
        handX,
        handY
      );
      ctx.stroke();

      // Taut pulled strand connecting tangle to hands
      ctx.strokeStyle = yarnColor;
      ctx.lineWidth = lineW;
      ctx.beginPath();
      ctx.moveTo(tangleExitX, tangleExitY);
      ctx.quadraticCurveTo(
        (tangleExitX + handX) * 0.5,
        (tangleExitY + handY) * 0.5 - slack,
        handX,
        handY
      );
      ctx.stroke();

      // Tail trailing downward from hands — grows smoothly as user scrolls down the portfolio
      const tailLen = 55 + smoothProgress * (height * 0.55);
      const tailEndX = handX - 24 - smoothProgress * 90;
      const tailEndY = handY + tailLen;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.bezierCurveTo(
        handX - 18,
        handY + tailLen * 0.35,
        tailEndX + 28,
        handY + tailLen * 0.72,
        tailEndX,
        tailEndY
      );
      ctx.stroke();

      // Highlight knot at the end of the pulled strand
      ctx.beginPath();
      ctx.arc(tailEndX, tailEndY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = starColor;
      ctx.fill();

      ctx.restore();
      ctx.restore();
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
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
