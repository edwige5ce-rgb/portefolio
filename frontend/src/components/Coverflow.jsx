import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Coverflow = ({ images, captions, title, onOpen }) => {
  const [active, setActive] = useState(0);
  const startX = useRef(null);
  const swiped = useRef(false);
  const n = images.length;
  const go = (step) => setActive((a) => (a + step + n) % n);

  // Distance la plus courte à l'image active (carrousel en boucle)
  const offsetOf = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const button = 'w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors';

  return (
    <div
      className="outline-none"
      tabIndex={0}
      role="region"
      aria-label={`Galerie ${title}`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div
        className="relative w-full overflow-hidden select-none"
        style={{ perspective: '1600px', touchAction: 'pan-y' }}
        onPointerDown={(e) => { startX.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 50) { swiped.current = true; go(dx < 0 ? 1 : -1); }
        }}
      >
        {/* Cale qui donne sa hauteur au carrousel */}
        <div className="w-[76%] md:w-[58%] max-w-[900px] mx-auto aspect-[16/10]" />
        {images.map((src, i) => {
          const d = offsetOf(i);
          const abs = Math.abs(d);
          return (
            <button
              type="button"
              key={src}
              aria-label={d === 0 ? `Agrandir la vue ${i + 1}` : `Afficher la vue ${i + 1}`}
              tabIndex={abs > 1 ? -1 : 0}
              onClick={() => {
                if (swiped.current) { swiped.current = false; return; }
                if (d === 0) onOpen(i); else setActive(i);
              }}
              className="absolute top-0 left-1/2 w-[76%] md:w-[58%] max-w-[900px] aspect-[16/10] rounded-3xl overflow-hidden bg-[#1a1a1a] shadow-2xl transition-all duration-700 ease-out"
              style={{
                transform: `translateX(${-50 + d * 55}%) translateZ(${-abs * 220}px) rotateY(${-Math.sign(d) * 38}deg)`,
                zIndex: 10 - abs,
                opacity: abs > 2 ? 0 : 1 - abs * 0.3,
                pointerEvents: abs > 2 ? 'none' : 'auto',
              }}
            >
              <img src={src} alt={`${title} - Vue ${i + 1}`} draggable="false" className="w-full h-full object-cover" />
            </button>
          );
        })}
      </div>

      <p className="max-w-2xl mx-auto px-6 mt-8 text-center text-white/70 text-sm md:text-base min-h-[3rem]">
        {captions[active % captions.length]}
      </p>

      <div className="flex justify-center items-center gap-6 mt-6">
        <button type="button" aria-label="Image précédente" onClick={() => go(-1)} className={button}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <span className="text-white/50 text-sm tabular-nums">{active + 1} / {n}</span>
        <button type="button" aria-label="Image suivante" onClick={() => go(1)} className={button}>
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Coverflow;
