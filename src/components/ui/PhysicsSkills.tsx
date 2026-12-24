import { useEffect, useRef, useState } from "react";
import { skillGroups } from "../../data/skills";
import { useTheme } from "../../context/ThemeContext";
import { SparkleIcon } from "./CustomIcons";

type PhysicsItem = {
  name: string;
  icon: React.ReactNode;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
};

export function PhysicsSkills() {
  const { dark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<PhysicsItem[]>([]);
  const itemElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number | null>(null);

  const dragIdxRef = useRef<number | null>(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const mousePosRef = useRef({ x: 0, y: 0 });
  const prevMousePosRef = useRef({ x: 0, y: 0 });

  const [skillsList] = useState(() => skillGroups.flatMap((group) => group.items));
  const [dimensions, setDimensions] = useState({ width: 800, height: 420 });

  const pillClass = dark
    ? "border-white/10 bg-[#1a1522] text-[#f5f0eb] hover:border-[#d99ba5]/40"
    : "border-[#1c171e]/10 bg-white text-[#1c171e] shadow-sm hover:border-[#b86b77]/40";

  useEffect(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setDimensions({ width: rect.width, height: rect.height });

    const cols = Math.max(2, Math.floor((rect.width - 32) / 115));
    itemsRef.current = skillsList.map((skill, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      return {
        ...skill,
        x: Math.min(rect.width - 120, Math.max(8, col * 105 + 12 + Math.random() * 14)),
        y: row * 44 + 20,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 2,
        width: 112,
        height: 34,
      };
    });

    setTimeout(() => {
      itemElementsRef.current.forEach((el, idx) => {
        if (el && itemsRef.current[idx]) {
          itemsRef.current[idx].width = el.offsetWidth;
          itemsRef.current[idx].height = el.offsetHeight;
        }
      });
    }, 120);

    const handleResize = () => {
      if (!containerRef.current) return;
      const r = containerRef.current.getBoundingClientRect();
      setDimensions({ width: r.width, height: r.height });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [skillsList]);

  useEffect(() => {
    const gravity = 0.22;
    const bounce = 0.45;
    const friction = 0.98;

    const updatePhysics = () => {
      const items = itemsRef.current;
      const w = dimensions.width;
      const h = dimensions.height;

      if (dragIdxRef.current !== null) {
        const item = items[dragIdxRef.current];
        if (item) {
          item.vx = mousePosRef.current.x - prevMousePosRef.current.x;
          item.vy = mousePosRef.current.y - prevMousePosRef.current.y;
          item.x = Math.max(0, Math.min(w - item.width, mousePosRef.current.x - dragOffsetRef.current.x));
          item.y = Math.max(0, Math.min(h - item.height, mousePosRef.current.y - dragOffsetRef.current.y));
          prevMousePosRef.current = { ...mousePosRef.current };
        }
      }

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (i === dragIdxRef.current) continue;
        item.vy += gravity;
        item.x += item.vx;
        item.y += item.vy;

        if (item.y + item.height > h) {
          item.y = h - item.height;
          item.vy = -item.vy * bounce;
          item.vx *= friction;
        }
        if (item.y < 0) {
          item.y = 0;
          item.vy = -item.vy * bounce;
        }
        if (item.x < 0) {
          item.x = 0;
          item.vx = -item.vx * bounce;
        }
        if (item.x + item.width > w) {
          item.x = w - item.width;
          item.vx = -item.vx * bounce;
        }
      }

      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i];
          const b = items[j];
          const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
          const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const pushX = overlapX * 0.52;
              const dir = a.x + a.width / 2 < b.x + b.width / 2 ? -1 : 1;
              if (i !== dragIdxRef.current) a.x += pushX * dir;
              if (j !== dragIdxRef.current) b.x -= pushX * dir;
              const tmp = a.vx;
              a.vx = b.vx * bounce;
              b.vx = tmp * bounce;
            } else {
              const pushY = overlapY * 0.52;
              const dir = a.y + a.height / 2 < b.y + b.height / 2 ? -1 : 1;
              if (i !== dragIdxRef.current) a.y += pushY * dir;
              if (j !== dragIdxRef.current) b.y -= pushY * dir;
              const tmp = a.vy;
              a.vy = b.vy * bounce;
              b.vy = tmp * bounce;
            }
          }
        }
      }

      itemElementsRef.current.forEach((el, idx) => {
        const item = items[idx];
        if (el && item) {
          el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
        }
      });

      requestRef.current = requestAnimationFrame(updatePhysics);
    };

    requestRef.current = requestAnimationFrame(updatePhysics);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [dimensions]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (dragIdxRef.current !== null && e.touches[0]) {
        handleDrag(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => el.removeEventListener("touchmove", onTouchMove);
  }, []);

  const handleStartDrag = (idx: number, clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    const item = itemsRef.current[idx];
    if (item) {
      dragIdxRef.current = idx;
      dragOffsetRef.current = { x: localX - item.x, y: localY - item.y };
      mousePosRef.current = { x: localX, y: localY };
      prevMousePosRef.current = { x: localX, y: localY };
    }
  };

  const handleDrag = (clientX: number, clientY: number) => {
    if (dragIdxRef.current === null || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mousePosRef.current = { x: clientX - rect.left, y: clientY - rect.top };
  };

  const handleEndDrag = () => {
    dragIdxRef.current = null;
  };

  const handleToss = () => {
    itemsRef.current.forEach((item) => {
      item.vx = (Math.random() - 0.5) * 14;
      item.vy = -Math.random() * 12 - 5;
    });
  };

  return (
    <div className="relative w-full">
      <div
        ref={containerRef}
        className={`relative h-[400px] w-full overflow-hidden rounded-[28px] border p-4 transition-colors duration-300 md:h-[440px] ${dark ? "border-white/[0.08] bg-[#14101a]/75" : "border-[#1c171e]/[0.08] bg-white/75"
          }`}
        style={{ touchAction: "none" }}
        onMouseMove={(e) => handleDrag(e.clientX, e.clientY)}
        onMouseLeave={handleEndDrag}
        onMouseUp={handleEndDrag}
        onTouchEnd={handleEndDrag}
        onTouchCancel={handleEndDrag}
      >
        {skillsList.map((skill, idx) => (
          <div
            key={skill.name}
            ref={(el) => {
              itemElementsRef.current[idx] = el;
            }}
            onMouseDown={(e) => handleStartDrag(idx, e.clientX, e.clientY)}
            onTouchStart={(e) => {
              e.stopPropagation();
              if (e.touches[0]) handleStartDrag(idx, e.touches[0].clientX, e.touches[0].clientY);
            }}
            className={`absolute flex shrink-0 cursor-grab select-none items-center gap-2 rounded-full border px-3.5 py-1.5 transition-shadow active:cursor-grabbing ${pillClass}`}
            style={{ left: 0, top: 0, willChange: "transform", touchAction: "none" }}
          >
            <span className="shrink-0 text-sm" style={{ color: skill.color }}>
              {skill.icon}
            </span>
            <span className="text-xs font-medium">{skill.name}</span>
          </div>
        ))}

        <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between">
          <p className={`font-mono-meta text-[11px] select-none ${dark ? "text-[#9e93a3]/70" : "text-[#6e6370]/70"}`}>
            Drag or toss the badges
          </p>
          <button
            type="button"
            onClick={handleToss}
            className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition hover:-translate-y-0.5 active:scale-95 ${dark
              ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
              : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
              }`}
          >
            <SparkleIcon size={13} />
            <span>Toss Stack</span>
          </button>
        </div>
      </div>
    </div>
  );
}
