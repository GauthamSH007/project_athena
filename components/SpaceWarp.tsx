"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Star = {
  x: number;
  y: number;
  z: number;
  previousZ: number;
  brightness: number;
};

const MAX_DPR = 10.5;
const DEPTH = 22;
const SPEED = 0.001;

function randomCoordinate() {
  return Math.random() * 2 - 1;
}

function resetStar(star: Star, farAway = true) {
  star.x = randomCoordinate();
  star.y = randomCoordinate();
  star.z = farAway ? DEPTH * (0.65 + Math.random() * 0.35) : Math.random() * DEPTH;
  star.previousZ = star.z;
  star.brightness = 0.45 + Math.random() * 0.55;
}

export default function SpaceWarp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const canvasElement = canvas;
    const drawingContext = context;

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let perspective = 0;
    let animationFrame = 0;
    let previousTime = performance.now();
    const stars: Star[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function starCount() {
      if (reducedMotion.matches) return 130;
      return Math.max(400, Math.min(560, Math.round((window.innerWidth * window.innerHeight) / 3500)));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = window.innerWidth;
      height = window.innerHeight;
      centerX = width / 2;
      centerY = height / 2;
      perspective = Math.min(width, height) * 0.92;
      canvasElement.width = Math.round(width * dpr);
      canvasElement.height = Math.round(height * dpr);
      canvasElement.style.width = `${width}px`;
      canvasElement.style.height = `${height}px`;
      drawingContext.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = starCount();
      stars.length = targetCount;
      for (let index = 0; index < targetCount; index += 1) {
        const star = stars[index] ?? { x: 0, y: 0, z: DEPTH, previousZ: DEPTH, brightness: 1 };
        resetStar(star, false);
        stars[index] = star;
      }
    }

    function draw(staticFrame = false, elapsed = 0) {
      drawingContext.fillStyle = "#000000";
      drawingContext.fillRect(0, 0, width, height);

      for (let index = 0; index < stars.length; index += 1) {
        const star = stars[index];
        const previousScale = perspective / star.previousZ;
        const previousX = centerX + star.x * previousScale;
        const previousY = centerY + star.y * previousScale;

        if (!staticFrame) {
          star.previousZ = star.z;
          star.z -= elapsed * SPEED;
        }

        const scale = perspective / star.z;
        const screenX = centerX + star.x * scale;
        const screenY = centerY + star.y * scale;

        if (
          star.z < 0.35 ||
          screenX < -80 || screenX > width + 80 ||
          screenY < -80 || screenY > height + 80
        ) {
          resetStar(star);
          continue;
        }

        const proximity = 1 - star.z / DEPTH;
        const alpha = (0.25 + proximity * 0.75) * star.brightness;
        const radius = 0.35 + proximity * 1.65;

        drawingContext.strokeStyle = `rgba(225, 235, 255, ${alpha * 0.45})`;
        drawingContext.lineWidth = Math.max(0.4, radius * 0.65);
        drawingContext.beginPath();
        drawingContext.moveTo(previousX, previousY);
        drawingContext.lineTo(screenX, screenY);
        drawingContext.stroke();

        drawingContext.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        drawingContext.beginPath();
        drawingContext.arc(screenX, screenY, radius, 0, Math.PI * 2);
        drawingContext.fill();
      }
    }

    function animate(time: number) {
      const elapsed = Math.min(40, time - previousTime);
      previousTime = time;
      draw(false, elapsed);
      animationFrame = window.requestAnimationFrame(animate);
    }

    function updateMotionPreference() {
      window.cancelAnimationFrame(animationFrame);
      previousTime = performance.now();
      resize();
      if (reducedMotion.matches) {
        draw(true);
      } else {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    window.addEventListener("resize", updateMotionPreference);
    reducedMotion.addEventListener("change", updateMotionPreference);
    updateMotionPreference();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", updateMotionPreference);
      reducedMotion.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  if (pathname === "/the-finale") {
    return null;
  }

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
