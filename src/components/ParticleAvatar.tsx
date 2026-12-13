import { useEffect, useRef, useState } from "react";

type Dot = {
  sx: number;
  sy: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  delay: number;
};

export default function ParticleAvatar({ src, alt }: { src: string; alt: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageOpacity, setImageOpacity] = useState(0);
  const [darkBackground, setDarkBackground] = useState("#05070a");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setImageOpacity(1);
      return;
    }

    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    let frame = 0;
    let cancelled = false;
    let started = false;
    const image = new Image();
    image.src = src;

    const animate = (dots: Dot[], width: number, height: number) => {
      if (started) return;
      started = true;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const startedAt = performance.now();
      const duration = 3000;

      const draw = (now: number) => {
        if (cancelled) return;
        const elapsed = now - startedAt;
        ctx.clearRect(0, 0, width, height);

        for (const dot of dots) {
          const localElapsed = Math.max(0, elapsed - dot.delay);
          const localDuration = duration - dot.delay;
          const raw = localElapsed >= localDuration ? 1 : Math.min(1, localElapsed / localDuration);
          const eased = 1 - Math.pow(1 - raw, 4);
          const x = dot.startX + (dot.targetX - dot.startX) * eased;
          const y = dot.startY + (dot.targetY - dot.startY) * eased;
          const opacity = Math.min(1, localElapsed / 260);
          ctx.globalAlpha = opacity * dot.alpha;
          ctx.fillStyle = `rgb(${dot.r}, ${dot.g}, ${dot.b})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (elapsed >= 2600) {
          setImageOpacity(Math.min(1, (elapsed - 2600) / 400));
        }

        if (elapsed < duration) {
          frame = requestAnimationFrame(draw);
        } else {
          ctx.clearRect(0, 0, width, height);
          setImageOpacity(1);
        }
      };

      frame = requestAnimationFrame(draw);
    };

    image.onload = () => {
      if (cancelled) return;
      const rect = root.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const corner = document.createElement("canvas");
      corner.width = corner.height = 16;
      const cornerCtx = corner.getContext("2d", { willReadFrequently: true });
      if (cornerCtx) {
        cornerCtx.drawImage(image, 0, 0, 16, 16);
        const sample = cornerCtx.getImageData(0, 0, 16, 16).data;
        let r = 0;
        let g = 0;
        let b = 0;
        for (let i = 0; i < sample.length; i += 4) {
          r += sample[i];
          g += sample[i + 1];
          b += sample[i + 2];
        }
        const count = sample.length / 4;
        setDarkBackground(`rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})`);
      }

      const offscreen = document.createElement("canvas");
      offscreen.width = image.naturalWidth;
      offscreen.height = image.naturalHeight;
      const ctx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!ctx) {
        setImageOpacity(1);
        return;
      }

      ctx.drawImage(image, 0, 0);
      const pixels = ctx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      const scale = Math.max(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const drawnWidth = image.naturalWidth * scale;
      const drawnHeight = image.naturalHeight * scale;
      const offsetX = (rect.width - drawnWidth) * 0.38;
      const offsetY = (rect.height - drawnHeight) * 0.12;
      const step = 4;
      const candidates: Dot[] = [];

      for (let sy = 0; sy < image.naturalHeight; sy += step) {
        for (let sx = 0; sx < image.naturalWidth; sx += step) {
          const index = (sy * image.naturalWidth + sx) * 4;
          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          if (brightness < 35) continue;

          const angle = Math.random() * Math.PI * 2;
          const scatter = 0.38 + Math.random() * 0.62;
          const startX = rect.width * 0.5 + Math.cos(angle) * rect.width * scatter;
          const startY = rect.height * 0.5 + Math.sin(angle) * rect.height * scatter;
          candidates.push({
            sx,
            sy,
            r,
            g,
            b,
            alpha: Math.min(1, 0.42 + brightness / 360),
            targetX: offsetX + (sx / image.naturalWidth) * drawnWidth,
            targetY: offsetY + (sy / image.naturalHeight) * drawnHeight,
            startX,
            startY,
            delay: Math.random() * 500,
          });
        }
      }

      let dots = candidates;
      if (dots.length > 3000) {
        const sampled: Dot[] = [];
        const stride = dots.length / 3000;
        for (let i = 0; i < 3000; i += 1) {
          sampled.push(dots[Math.floor(i * stride)]);
        }
        dots = sampled;
      }

      animate(dots, rect.width, rect.height);
    };

    image.onerror = () => setImageOpacity(1);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [src]);

  return (
    <div
      ref={rootRef}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: darkBackground,
      }}
    >
      <img
        className="portrait"
        src={src}
        alt={alt}
        style={{ opacity: imageOpacity, transition: "none" }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
          opacity: imageOpacity >= 1 ? 0 : 1,
        }}
      />
    </div>
  );
}
