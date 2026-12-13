import React, { useEffect, useRef } from 'react';

/**
 * Scroll-driven editorial canvas illustration:
 * - A chaotic tangled yarn scribble sits at the top of the page and visibly unwinds as you scroll.
 * - A continuous yarn line sweeps left-to-right from top to bottom across the entire document.
 * - An illustrated puller travels from top to bottom along the leading tip, actively tugging the line.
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

    const getScrollState = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollY = window.scrollY;
      return {
        scrollY,
        maxScroll,
        progress: Math.min(1, Math.max(0, scrollY / maxScroll)),
      };
    };

    let targetState = getScrollState();
    let smoothProgress = targetState.progress;
    let smoothScrollY = targetState.scrollY;
    let prevSmooth = smoothProgress;

    const onScroll = () => {
      targetState = getScrollState();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Organic tangle loop descriptors (normalized around 0,0)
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

    const accents = [
      { type: 'star', ox: -1.35, oy: -0.72, size: 10, phase: 0.2 },
      { type: 'star', ox: -1.05, oy: -0.95, size: 15, phase: 1.1 },
      { type: 'star', ox: -1.45, oy: -0.15, size: 9, phase: 2.3 },
      { type: 'star', ox: -0.42, oy: 0.88, size: 9, phase: 3.1 },
      { type: 'star', ox: -0.32, oy: 1.12, size: 13, phase: 0.8 },
      { type: 'dash', ox: -1.2, oy: -0.52, angle: 0.55, len: 22, phase: 1.4 },
      { type: 'dash', ox: -0.7, oy: -1.02, angle: 0.95, len: 24, phase: 2.1 },
      { type: 'dash', ox: -1.52, oy: 0.22, angle: 0.1, len: 18, phase: 0.5 },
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
     * Draws the flat editorial character pulling the yarn strand.
     * `facing` = 1 faces right (pulling left-to-right); `facing` = -1 faces left.
     * Returns the exact (handX, handY) screen coordinates where the yarn attaches.
     */
    const drawPuller = (x, y, scale, leanAngle, facing, isDark) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale * facing, scale);
      ctx.rotate(leanAngle);

      const suitColor = isDark ? '#5B7CFA' : '#4C1D95';
      const suitShade = isDark ? '#3B5BDB' : '#3B0764';
      const shirtColor = isDark ? '#F5F3FF' : '#FFFFFF';
      const skinColor = '#E08E6D';
      const shoeColor = isDark ? '#D97757' : '#C2410C';
      const hairColor = isDark ? '#F5F3FF' : '#1E1B4B';

      // Back leg
      ctx.fillStyle = suitShade;
      ctx.beginPath();
      ctx.moveTo(-14, 20);
      ctx.lineTo(-30, 76);
      ctx.lineTo(-16, 78);
      ctx.lineTo(2, 24);
      ctx.closePath();
      ctx.fill();

      // Front leg
      ctx.fillStyle = suitColor;
      ctx.beginPath();
      ctx.moveTo(-4, 20);
      ctx.lineTo(14, 76);
      ctx.lineTo(28, 73);
      ctx.lineTo(12, 20);
      ctx.closePath();
      ctx.fill();

      // Shoes
      ctx.fillStyle = shoeColor;
      ctx.beginPath();
      ctx.roundRect(-36, 75, 22, 9, 4);
      ctx.roundRect(12, 72, 23, 9, 4);
      ctx.fill();

      // Shoe soles
      ctx.fillStyle = shirtColor;
      ctx.fillRect(-36, 82, 22, 3);
      ctx.fillRect(12, 79, 23, 3);

      // Jacket torso
      ctx.fillStyle = suitColor;
      ctx.beginPath();
      ctx.moveTo(-18, -32);
      ctx.quadraticCurveTo(-24, 0, -20, 24);
      ctx.lineTo(18, 24);
      ctx.quadraticCurveTo(22, -4, 14, -32);
      ctx.closePath();
      ctx.fill();

      // Shirt V
      ctx.fillStyle = shirtColor;
      ctx.beginPath();
      ctx.moveTo(-6, -32);
      ctx.lineTo(7, -32);
      ctx.lineTo(1, -5);
      ctx.closePath();
      ctx.fill();

      // Head
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.arc(0, -44, 10, 0, Math.PI * 2);
      ctx.fill();

      // Hair
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.arc(-2, -49, 9.5, Math.PI * 0.9, Math.PI * 2.15);
      ctx.fill();

      // Back arm reaching out in direction of pull
      ctx.strokeStyle = suitShade;
      ctx.lineWidth = 11.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-4, -22);
      ctx.quadraticCurveTo(20, -17, 42, -25);
      ctx.stroke();

      // Front arm pulling strand
      ctx.strokeStyle = suitColor;
      ctx.lineWidth = 12.5;
      ctx.beginPath();
      ctx.moveTo(6, -24);
      ctx.quadraticCurveTo(24, -10, 46, -21);
      ctx.stroke();

      // Cuffs
      ctx.strokeStyle = shirtColor;
      ctx.lineWidth = 10.5;
      ctx.beginPath();
      ctx.moveTo(36, -23);
      ctx.lineTo(43, -24);
      ctx.stroke();

      // Hands gripping yarn
      const localHandX = 49;
      const localHandY = -24;
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.arc(localHandX, localHandY, 6.2, 0, Math.PI * 2);
      ctx.arc(localHandX - 4, localHandY + 11, 5.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      const cos = Math.cos(leanAngle);
      const sin = Math.sin(leanAngle);
      const rx = localHandX * cos - localHandY * sin;
      const ry = localHandX * sin + localHandY * cos;
      return {
        handX: x + rx * scale * facing,
        handY: y + ry * scale,
      };
    };

    const draw = (time) => {
      animId = requestAnimationFrame(draw);

      smoothProgress += (targetState.progress - smoothProgress) * 0.09;
      smoothScrollY += (targetState.scrollY - smoothScrollY) * 0.12;
      const scrollDelta = smoothProgress - prevSmooth;
      prevSmooth = smoothProgress;

      const t = time * 0.001;
      const isDark = themeRef.current === 'dark';

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const isTablet = width >= 640 && width < 1024;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);

      const yarnColor = isDark ? '#F8F7FF' : '#4C1D95';
      const yarnGlow = isDark ? 'rgba(192, 132, 252, 0.34)' : 'rgba(124, 58, 237, 0.15)';
      const starColor = isDark ? '#F59E0B' : '#D97706';
      const dashColor = isDark ? 'rgba(245, 243, 255, 0.8)' : 'rgba(124, 58, 237, 0.38)';

      // Responsive scale factor across all device widths (320px .. 2560px)
      const figScale = isDesktop
        ? Math.min(Math.max(width / 1380, 0.72), 1.08)
        : isTablet
        ? 0.72
        : Math.max(0.48, Math.min(width / 620, 0.65));

      const baseScale = isDesktop
        ? Math.min(width * 0.135, 175)
        : isTablet
        ? Math.min(width * 0.16, 130)
        : Math.min(width * 0.21, 92);

      // Tangle lives in top-right of the document (in Hero) and scrolls away naturally as the line pulls down
      const tangleDocX = isDesktop ? width * 0.84 : width * 0.78;
      const tangleDocY = isDesktop ? height * 0.38 : height * 0.25;
      const tangleScreenY = tangleDocY - smoothScrollY;

      // Tangle unwinds & shrinks as the user scrolls from top to bottom
      const tangleScale = baseScale * (1 - smoothProgress * 0.72);
      const tensionJitter = Math.min(16, Math.abs(scrollDelta) * 850);
      const activeLoopCount = Math.max(3, Math.round(tangleLoops.length * (1 - smoothProgress * 0.8)));

      // Line + Puller trajectory across progress u in [0, 1]:
      // Y goes steadily from upper-middle in Hero down to lower viewport at Footer (top -> bottom)
      // X sweeps smoothly across the viewport from left to right (with graceful S-sweeps top -> bottom)
      const heroPullY = isDesktop ? height * 0.44 : height * 0.32;
      const bottomPullY = isDesktop ? height * 0.8 : height * 0.78;

      const getPointAt = (u) => {
        // Horizontal sweeps: starts near tangle (right), sweeps cleanly to left margin,
        // then weaves Left -> Right -> Left -> Right from top to bottom!
        const leftX = isDesktop ? width * 0.1 : width * 0.14;
        const rightX = isDesktop ? width * 0.88 : width * 0.86;
        let sx;
        if (u < 0.12) {
          // Pull out from tangle toward left side as we leave Hero
          const k = u / 0.12;
          const ease = k * k * (3 - 2 * k);
          const startX = isDesktop ? width * 0.62 : width * 0.36;
          sx = startX + (leftX - startX) * ease;
        } else {
          // Sweep left -> right -> left -> right across the remaining scroll (2.5 full sweeps ending on right)
          const k = (u - 0.12) / 0.88;
          const wave = (1 - Math.cos(k * Math.PI * 3)) * 0.5; // 0 (left) -> 1 (right) -> 0 (left) -> 1 (right)
          sx = leftX + (rightX - leftX) * wave;
        }

        const docY = u * maxScroll + heroPullY + (bottomPullY - heroPullY) * u;
        return { x: sx, docY };
      };

      // Subtle transparency below Hero so page content stays 100% crisp and readable
      const heroFade = Math.max(0, 1 - smoothProgress * 4);
      const sceneAlpha = isDesktop
        ? 0.42 + heroFade * 0.52
        : 0.34 + heroFade * 0.44;

      const lineW = isDesktop ? 4.8 : isTablet ? 4.0 : 3.2;

      ctx.save();

      // 1. Draw Floating Stars & Tangle while visible near top of page
      if (tangleScreenY > -baseScale * 2.2) {
        ctx.globalAlpha = Math.max(0.18, sceneAlpha);

        accents.forEach((acc) => {
          const bobY = Math.sin(t * 1.4 + acc.phase) * 4;
          const ax = tangleDocX + acc.ox * baseScale;
          const ay = tangleScreenY + acc.oy * baseScale + bobY;
          if (acc.type === 'star') {
            drawStar(ax, ay, acc.size * (isDesktop ? 1 : 0.65), starColor);
          } else {
            ctx.save();
            ctx.translate(ax, ay);
            ctx.rotate(acc.angle);
            ctx.strokeStyle = dashColor;
            ctx.lineWidth = isDesktop ? 4.5 : 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-acc.len * 0.5, 0);
            ctx.lineTo(acc.len * 0.5, 0);
            ctx.stroke();
            ctx.restore();
          }
        });

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Tangle glow
        ctx.strokeStyle = yarnGlow;
        ctx.lineWidth = lineW + 5;
        for (let i = 0; i < activeLoopCount; i++) {
          const lp = tangleLoops[i];
          const wobble = Math.sin(t * 1.5 + i) * (2 + tensionJitter);
          ctx.beginPath();
          ctx.moveTo(tangleDocX + lp.ax * tangleScale, tangleScreenY + lp.ay * tangleScale);
          ctx.bezierCurveTo(
            tangleDocX + lp.cx1 * tangleScale + wobble,
            tangleScreenY + lp.cy1 * tangleScale - wobble,
            tangleDocX + lp.cx2 * tangleScale - wobble,
            tangleScreenY + lp.cy2 * tangleScale + wobble,
            tangleDocX + lp.bx * tangleScale,
            tangleScreenY + lp.by * tangleScale
          );
          ctx.stroke();
        }

        // Tangle primary crisp stroke
        ctx.strokeStyle = yarnColor;
        ctx.lineWidth = lineW;
        for (let i = 0; i < activeLoopCount; i++) {
          const lp = tangleLoops[i];
          const wobble = Math.sin(t * 1.5 + i) * (2 + tensionJitter);
          ctx.beginPath();
          ctx.moveTo(tangleDocX + lp.ax * tangleScale, tangleScreenY + lp.ay * tangleScale);
          ctx.bezierCurveTo(
            tangleDocX + lp.cx1 * tangleScale + wobble,
            tangleScreenY + lp.cy1 * tangleScale - wobble,
            tangleDocX + lp.cx2 * tangleScale - wobble,
            tangleScreenY + lp.cy2 * tangleScale + wobble,
            tangleDocX + lp.bx * tangleScale,
            tangleScreenY + lp.by * tangleScale
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Compute Current Puller Position (Top -> Bottom, sweeping Left -> Right)
      const tipPt = getPointAt(smoothProgress);
      const aheadPt = getPointAt(Math.min(1, smoothProgress + 0.015));
      const behindPt = getPointAt(Math.max(0, smoothProgress - 0.015));
      const dx = aheadPt.x - behindPt.x;
      // Face left initially when pulling away from right-side tangle, then face horizontal travel direction
      const facing = smoothProgress < 0.12 ? -1 : dx >= 0 ? 1 : -1;

      const pullerScreenX = tipPt.x;
      const pullerScreenY = tipPt.docY - smoothScrollY;
      const leanAngle = 0.08 + Math.min(0.18, Math.abs(scrollDelta) * 5 + smoothProgress * 0.08);

      // 3. Draw the Unraveled Yarn Line from the Tangle all the way down to the Puller's Hands
      const anchorLoop = tangleLoops[Math.max(0, activeLoopCount - 1)];
      const exitX = tangleDocX + anchorLoop.ax * tangleScale;
      const exitScreenY = tangleScreenY + anchorLoop.ay * tangleScale;

      ctx.globalAlpha = sceneAlpha;
      const { handX, handY } = drawPuller(
        pullerScreenX,
        pullerScreenY,
        figScale,
        leanAngle,
        facing,
        isDark
      );

      // Sample points along u in [0, smoothProgress] in document coordinates -> screen space
      const steps = Math.max(24, Math.floor(smoothProgress * 160));
      const pathPts = [{ x: exitX, y: exitScreenY }];
      for (let s = 1; s < steps; s++) {
        const u = (s / steps) * smoothProgress;
        const pt = getPointAt(u);
        pathPts.push({ x: pt.x, y: pt.docY - smoothScrollY });
      }
      pathPts.push({ x: handX, y: handY });

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Glow pass along full unraveled ribbon
      ctx.strokeStyle = yarnGlow;
      ctx.lineWidth = lineW + 6;
      ctx.beginPath();
      pathPts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // Primary crisp yarn line
      ctx.strokeStyle = yarnColor;
      ctx.lineWidth = lineW;
      ctx.beginPath();
      pathPts.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();

      // Small leading loose tail past the puller's hands
      const tailDir = facing;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.quadraticCurveTo(
        handX + tailDir * 16,
        handY + 12,
        handX + tailDir * 24,
        handY + 26
      );
      ctx.stroke();

      // Warm accent knot at the very tip
      ctx.beginPath();
      ctx.arc(handX + tailDir * 24, handY + 26, isDesktop ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = starColor;
      ctx.fill();

      ctx.restore();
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
