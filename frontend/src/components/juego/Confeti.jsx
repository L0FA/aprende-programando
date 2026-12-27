'use client';
// Confeti al terminar una lección perfecta. Adaptado de "Confetti" de Motion en 21st.dev
// (https://21st.dev/@motiondotdev/components/motion-confetti): se dispara solo, con los colores de la marca.
import { useEffect, useRef, useState } from 'react';
import { animate } from 'motion/react';

const COLORES = ['#5a45e0', '#8c7bff', '#ffb619', '#0b855a', '#3dd39a', '#ec6614'];
const FORMAS = ['circulo', 'rect', 'rect', 'tira', 'tira'];
const CUADROS = 40;
const POP = 0.08;

function cuadros({ angulo, velocidad, decae, gravedad, oscilacion, desfase, tamano, ticks, giros, rotacion }) {
  const transform = [];
  const opacity = [];
  let v = velocidad;
  let x = 0;
  let y = 0;
  let w = desfase;
  let tick = 0;
  for (let i = 0; i <= CUADROS; i++) {
    const t = i / CUADROS;
    if (i > 0) {
      const objetivo = Math.round((i * ticks) / CUADROS);
      while (tick < objetivo) {
        x += Math.cos(angulo) * v;
        y += Math.sin(angulo) * v + gravedad * 3;
        v *= decae;
        w += oscilacion;
        tick++;
      }
    }
    const tx = i === 0 ? 0 : x + Math.cos(w) * 15 * tamano;
    const escala = t < POP * 0.6 ? (t / (POP * 0.6)) * 1.15 : t < POP ? 1.15 - ((t - POP * 0.6) / (POP * 0.4)) * 0.15 : 1;
    transform.push(`translate(${tx}px, ${y}px) scale(${escala}) rotateY(${giros * 360 * t}deg) rotate(${rotacion}deg)`);
    opacity.push(t <= 0.5 ? 1 : t <= 0.8 ? 1 - ((t - 0.5) / 0.3) * 0.5 : 0.5 - ((t - 0.8) / 0.2) * 0.5);
  }
  return { transform, opacity };
}

function Particula({ p }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const anim = animate(ref.current, p.keyframes, { duration: p.duracion, ease: 'linear' });
    return () => anim.cancel();
  }, [p]);
  const ancho = p.forma === 'tira' ? p.tam * 0.3 : p.forma === 'rect' ? p.tam * 0.7 : p.tam;
  const alto = p.forma === 'tira' ? p.tam * 2 : p.tam;
  return (
    <div
      ref={ref}
      style={{
        position: 'absolute', width: ancho, height: alto, backgroundColor: p.color, willChange: 'transform, opacity',
        borderRadius: p.forma === 'circulo' ? '50%' : p.forma === 'tira' ? p.tam * 0.12 : 2,
      }}
    />
  );
}

export default function Confeti({ cantidad = 70, velocidad = 26, apertura = 110, duracion = 2.6 }) {
  const [particulas, setParticulas] = useState([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ticks = Math.round(duracion * 60);
    setParticulas(Array.from({ length: cantidad }, () => {
      const rad = apertura * (Math.PI / 180);
      return {
        keyframes: cuadros({
          angulo: -Math.PI / 2 + (0.5 * rad - Math.random() * rad),
          velocidad: velocidad * 0.5 + Math.random() * velocidad,
          decae: 0.91,
          gravedad: 1,
          oscilacion: Math.min(0.11, Math.random() * 0.1 + 0.05),
          desfase: Math.random() * 10,
          tamano: 1,
          ticks,
          giros: 2 + Math.random() * 4,
          rotacion: Math.random() * 360,
        }),
        duracion,
        tam: 6 + Math.random() * 6,
        color: COLORES[Math.floor(Math.random() * COLORES.length)],
        forma: FORMAS[Math.floor(Math.random() * FORMAS.length)],
      };
    }));
    const t = setTimeout(() => setParticulas([]), (duracion + 0.5) * 1000);
    return () => clearTimeout(t);
  }, [cantidad, velocidad, apertura, duracion]);

  return (
    <div className="pointer-events-none absolute left-1/2 top-1/3 z-10" style={{ perspective: 800 }} aria-hidden>
      {particulas.map((p, i) => <Particula key={i} p={p} />)}
    </div>
  );
}
