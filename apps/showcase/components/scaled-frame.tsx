"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Iframe renderizado a un tamaño fijo (p. ej. 1280×800) y escalado para entrar en el contenedor.
 * onLoad recibe el iframe (mismo origen: se puede cambiar el data-theme del documento).
 */
export function ScaledFrame({ src, width, height, title, interactive = true, onLoad, maxScale = 1 }: {
  src: string; width: number; height: number; title: string; interactive?: boolean; maxScale?: number;
  onLoad?: (frame: HTMLIFrameElement) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(maxScale, e.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, maxScale]);

  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ height: height * scale }}>
      {scale > 0 && (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          onLoad={() => frame.current && onLoad?.(frame.current)}
          className="absolute top-0 left-1/2 origin-top border-0 bg-white"
          style={{ width, height, transform: `translateX(-50%) scale(${scale})`, pointerEvents: interactive ? "auto" : "none" }}
          tabIndex={interactive ? 0 : -1}
        />
      )}
    </div>
  );
}
