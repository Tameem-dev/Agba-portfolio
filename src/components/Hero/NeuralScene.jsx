import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

/*
 * NeuralScene — a slowly turning 3D network of nodes and synapses.
 * Signals (amber pulses) travel along the connections like data moving
 * through a model. The cursor tilts the network and lights up nearby nodes.
 *
 * Plain Canvas 2D, no libraries. Connections are computed once (rotation
 * keeps 3D distances the same), so each frame is just projection + drawing.
 * Pauses off-screen and in background tabs; one still frame under reduced motion.
 */

const ION = [111, 227, 255];
const SOLAR = [255, 177, 92];
const BONE = [236, 231, 220];

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildNetwork(count) {
  const r = rand(7);
  const nodes = [];
  for (let i = 0; i < count; i += 1) {
    // Points in a flattened ellipsoid, denser toward the core, like a brain-shaped cloud
    const u = r() * Math.PI * 2;
    const v = Math.acos(2 * r() - 1);
    const rad = Math.pow(r(), 0.55);
    nodes.push({
      x: Math.sin(v) * Math.cos(u) * rad * 1.35,
      y: Math.cos(v) * rad * 0.85,
      z: Math.sin(v) * Math.sin(u) * rad * 1.0,
      size: 0.6 + r() * 1.4,
      hub: r() > 0.93,
      phase: r() * Math.PI * 2,
    });
  }

  const edges = [];
  const maxDist = 0.42;
  for (let i = 0; i < count; i += 1) {
    const near = [];
    for (let j = i + 1; j < count; j += 1) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d < maxDist) near.push([j, d]);
    }
    near.sort((a, b) => a[1] - b[1]);
    const cap = nodes[i].hub ? 7 : 3;
    near.slice(0, cap).forEach(([j, d]) => edges.push({ a: i, b: j, d }));
  }
  return { nodes, edges };
}

export default function NeuralScene({ scrollRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 760px)').matches;
    const { nodes, edges } = buildNetwork(small ? 110 : 190);
    const proj = nodes.map(() => ({ x: 0, y: 0, z: 0, s: 0 }));

    let pulses = [];
    const r = rand(42);
    const spawnPulse = () => {
      const e = edges[Math.floor(r() * edges.length)];
      if (!e) return;
      const forward = r() > 0.5;
      pulses.push({ from: forward ? e.a : e.b, to: forward ? e.b : e.a, t: 0, speed: 0.008 + r() * 0.012, hops: 2 + Math.floor(r() * 4) });
    };
    for (let i = 0; i < (small ? 10 : 18); i += 1) spawnPulse();

    // Neighbour lookup so a signal can hop onward through the network
    const neighbours = nodes.map(() => []);
    edges.forEach((e) => {
      neighbours[e.a].push(e.b);
      neighbours[e.b].push(e.a);
    });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999 };
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      mouse.px = e.clientX - rect.left;
      mouse.py = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.px = -9999;
      mouse.py = -9999;
    };

    let raf = 0;
    let visible = true;
    let angle = 0.6;
    let last = performance.now();

    const draw = (now) => {
      const dt = Math.min(50, now - last) / 16.67;
      last = now;
      const scroll = scrollRef?.current ?? 0;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (!reduce) angle += 0.0016 * dt;

      // Network sits right of the text on wide screens, centred behind it on phones
      const cx = small ? W * 0.5 : W * 0.72;
      const cy = small ? H * 0.38 : H * 0.48;
      const scale = (small ? Math.min(W * 0.62, H * 0.42) : Math.min(W * 0.3, H * 0.58)) * (1 + scroll * 0.6);
      const ay = angle + mouse.x * 0.35;
      const ax = -0.25 + mouse.y * 0.25 + scroll * 0.4;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const camera = 3.2;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y1 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const persp = camera / (camera - z2);
        const p = proj[i];
        p.x = cx + x1 * scale * persp;
        p.y = cy + y1 * scale * persp;
        p.z = z2;
        p.s = persp;
      }

      ctx.clearRect(0, 0, W, H);

      // Soft core glow behind the network
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.5);
      g.addColorStop(0, 'rgba(111, 227, 255, 0.10)');
      g.addColorStop(0.45, 'rgba(255, 177, 92, 0.04)');
      g.addColorStop(1, 'rgba(3, 5, 12, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      const fade = small ? 0.55 : 1; // keep text readable on phones
      const hoverR = 140;

      // Synapses
      ctx.lineWidth = 1;
      for (let k = 0; k < edges.length; k += 1) {
        const e = edges[k];
        const a = proj[e.a];
        const b = proj[e.b];
        const depth = ((a.z + b.z) / 2 + 1.4) / 2.8; // 0 far → 1 near
        let alpha = (0.05 + depth * 0.22) * (1 - e.d / 0.5) * fade;
        const mx = (a.x + b.x) / 2 - mouse.px;
        const my = (a.y + b.y) / 2 - mouse.py;
        const md = Math.sqrt(mx * mx + my * my);
        const near = md < hoverR ? 1 - md / hoverR : 0;
        alpha += near * 0.5;
        const c = near > 0.05 ? SOLAR : ION;
        ctx.strokeStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const p = proj[i];
        const depth = (p.z + 1.4) / 2.8;
        const dx = p.x - mouse.px;
        const dy = p.y - mouse.py;
        const md = Math.sqrt(dx * dx + dy * dy);
        const near = md < hoverR ? 1 - md / hoverR : 0;
        const breathe = reduce ? 1 : 0.75 + 0.25 * Math.sin(now * 0.0015 + n.phase);
        const radius = (n.size * (n.hub ? 1.9 : 1)) * p.s * (1 + near * 0.8);
        const alpha = (0.25 + depth * 0.75) * breathe * fade + near * 0.4;
        const c = n.hub || near > 0.3 ? SOLAR : depth > 0.6 ? BONE : ION;

        if (n.hub || near > 0.3) {
          ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${(alpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${Math.min(1, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signals travelling along synapses
      if (!reduce) {
        ctx.globalCompositeOperation = 'lighter';
        const next = [];
        for (let k = 0; k < pulses.length; k += 1) {
          const pu = pulses[k];
          pu.t += pu.speed * dt * 1.6;
          const a = proj[pu.from];
          const b = proj[pu.to];
          const x = a.x + (b.x - a.x) * pu.t;
          const y = a.y + (b.y - a.y) * pu.t;
          const tx = a.x + (b.x - a.x) * Math.max(0, pu.t - 0.25);
          const ty = a.y + (b.y - a.y) * Math.max(0, pu.t - 0.25);
          const grad = ctx.createLinearGradient(tx, ty, x, y);
          grad.addColorStop(0, 'rgba(255, 177, 92, 0)');
          grad.addColorStop(1, `rgba(255, 190, 120, ${0.9 * fade})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 220, 180, ${fade})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if (pu.t >= 1) {
            const options = neighbours[pu.to].filter((j) => j !== pu.from);
            if (pu.hops > 0 && options.length) {
              next.push({ from: pu.to, to: options[Math.floor(r() * options.length)], t: 0, speed: pu.speed, hops: pu.hops - 1 });
            }
          } else {
            next.push(pu);
          }
        }
        pulses = next;
        while (pulses.length < (small ? 10 : 18)) spawnPulse();
        ctx.globalCompositeOperation = 'source-over';
      }

      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    const onResize = () => {
      resize();
      kick();
    };
    const onVis = () => {
      if (!document.hidden && visible) kick();
    };
    const onScroll = () => {
      if (reduce && visible) kick();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [scrollRef]);

  return <canvas ref={canvasRef} className={styles.scene} aria-hidden="true" />;
}
