import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const normalized = value.length === 3 ? value.split("").map((character) => character + character).join("") : value;
  const integer = Number.parseInt(normalized, 16);
  return [(integer >> 16) & 255, (integer >> 8) & 255, integer & 255];
}

export const Particles = ({
  className = "",
  quantity = 100,
  staticity = 50,
  ease = 50,
  size = 0.4,
  refresh = false,
  color = "#ffffff",
  vx = 0,
  vy = 0,
  ...props
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !container || !context) return undefined;

    const rgb = hexToRgb(color);
    const mouse = { x: 0, y: 0 };
    const dimensions = { width: 0, height: 0, dpr: window.devicePixelRatio || 1 };
    let animationFrame;
    let resizeTimer;
    let circles = [];

    const createCircle = () => ({
      x: Math.floor(Math.random() * dimensions.width),
      y: Math.floor(Math.random() * dimensions.height),
      translateX: 0,
      translateY: 0,
      size: Math.floor(Math.random() * 2) + size,
      alpha: 0,
      targetAlpha: Number.parseFloat((Math.random() * 0.6 + 0.1).toFixed(1)),
      dx: (Math.random() - 0.5) * 0.1,
      dy: (Math.random() - 0.5) * 0.1,
      magnetism: 0.1 + Math.random() * 4,
    });

    const clear = () => context.clearRect(0, 0, dimensions.width, dimensions.height);
    const draw = (circle) => {
      context.save();
      context.translate(circle.translateX, circle.translateY);
      context.beginPath();
      context.arc(circle.x, circle.y, circle.size, 0, 2 * Math.PI);
      context.fillStyle = `rgba(${rgb.join(", ")}, ${circle.alpha})`;
      context.fill();
      context.restore();
    };
    const remap = (value) => Math.max(0, value / 20);
    const resize = () => {
      dimensions.width = container.offsetWidth;
      dimensions.height = container.offsetHeight;
      canvas.width = dimensions.width * dimensions.dpr;
      canvas.height = dimensions.height * dimensions.dpr;
      canvas.style.width = `${dimensions.width}px`;
      canvas.style.height = `${dimensions.height}px`;
      context.setTransform(dimensions.dpr, 0, 0, dimensions.dpr, 0, 0);
      circles = Array.from({ length: quantity }, createCircle);
    };
    const animate = () => {
      clear();
      circles.forEach((circle, index) => {
        const edgeDistance = Math.min(circle.x + circle.translateX - circle.size, dimensions.width - circle.x - circle.translateX - circle.size, circle.y + circle.translateY - circle.size, dimensions.height - circle.y - circle.translateY - circle.size);
        circle.alpha = Math.min(circle.targetAlpha, circle.targetAlpha * remap(edgeDistance));
        circle.x += circle.dx + vx;
        circle.y += circle.dy + vy;
        circle.translateX += (mouse.x / (staticity / circle.magnetism) - circle.translateX) / ease;
        circle.translateY += (mouse.y / (staticity / circle.magnetism) - circle.translateY) / ease;
        if (circle.x < -circle.size || circle.x > dimensions.width + circle.size || circle.y < -circle.size || circle.y > dimensions.height + circle.size) circles[index] = createCircle();
        draw(circles[index]);
      });
      animationFrame = window.requestAnimationFrame(animate);
    };
    const moveMouse = (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left - dimensions.width / 2;
      const y = event.clientY - rect.top - dimensions.height / 2;
      if (x < dimensions.width / 2 && x > -dimensions.width / 2 && y < dimensions.height / 2 && y > -dimensions.height / 2) {
        mouse.x = x;
        mouse.y = y;
      }
    };
    const handleResize = () => { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(resize, 200); };
    resize();
    animate();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", moveMouse, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", moveMouse);
    };
  }, [color, ease, quantity, refresh, size, staticity, vx, vy]);

  return <div className={cn("pointer-events-none", className)} ref={containerRef} aria-hidden="true" {...props}><canvas ref={canvasRef} className="size-full" /></div>;
};
