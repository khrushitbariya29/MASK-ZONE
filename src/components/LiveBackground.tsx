import React, { useEffect, useRef, useState } from 'react';

export type BackgroundDetectionMood = 'idle' | 'mask' | 'nomask' | 'warn';

interface LiveBackgroundProps {
  detectionMood: BackgroundDetectionMood;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Simplex-noise 3-octave FBM flowing aurora gradient shader over #070B14
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform vec3 u_moodColor;
  uniform float u_moodStrength;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.52;
    for (int i = 0; i < 3; i++) {
      val += amp * snoise(p);
      p = p * 2.05 + vec2(17.3, -11.9);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 st = (v_uv - 0.5) * aspect;
    vec2 mouseOffset = (u_mouse - 0.5) * 0.25;

    float t = u_time * 0.09 + u_scroll * 0.85;
    float n1 = fbm(st * 1.45 + vec2(t, -t * 0.7) + mouseOffset);
    float n2 = fbm(st * 2.15 + vec2(-t * 0.65, t * 0.8) + n1 * 0.55);

    vec3 baseBg = vec3(0.027, 0.043, 0.078); // #070B14
    vec3 cyan   = vec3(0.0, 0.898, 1.0);    // #00E5FF
    vec3 blue   = vec3(0.161, 0.475, 1.0);  // #2979FF
    vec3 violet = vec3(0.486, 0.298, 1.0);  // #7C4DFF

    float ribbon = smoothstep(-0.2, 0.85, n1 * 0.55 + n2 * 0.45);
    float secondary = smoothstep(0.0, 0.9, n2 * 0.6 + 0.35);

    vec3 aurora = mix(blue, violet, clamp(v_uv.x * 0.65 + u_scroll * 0.35, 0.0, 1.0));
    aurora = mix(aurora, cyan, smoothstep(0.35, 0.9, ribbon));

    // Blend mood pulse when detection triggers mask/no-mask
    aurora = mix(aurora, u_moodColor, clamp(u_moodStrength * 0.75, 0.0, 0.75));

    float vignette = 1.0 - smoothstep(0.25, 1.25, length(st));
    float intensity = (0.14 + ribbon * 0.16 + secondary * 0.08 + u_moodStrength * 0.07) * (0.45 + vignette * 0.55);

    vec3 col = baseBg + aurora * intensity;
    gl_FragColor = vec4(col, 1.0);
  }
`;

// Lightweight low-poly 3D wireframe face & mask shield mesh (projected without external bundle bloat)
interface Vec3 { x: number; y: number; z: number; }
const FACE_VERTICES: Vec3[] = [
  // Upper cranial & brow crown
  { x: 0, y: -1.15, z: 0.25 },     // 0 top
  { x: -0.68, y: -0.82, z: 0.2 },  // 1 left temple
  { x: 0.68, y: -0.82, z: 0.2 },   // 2 right temple
  { x: -0.85, y: -0.22, z: 0.1 },  // 3 left cheek outer
  { x: 0.85, y: -0.22, z: 0.1 },   // 4 right cheek outer
  { x: -0.42, y: -0.35, z: 0.52 }, // 5 left eye ridge
  { x: 0.42, y: -0.35, z: 0.52 },  // 6 right eye ridge
  { x: 0, y: -0.45, z: 0.58 },     // 7 brow center
  // Respiratory mask shield polygon (lower facial ROI)
  { x: 0, y: -0.04, z: 0.74 },     // 8 nose bridge (mask top center)
  { x: -0.58, y: 0.04, z: 0.44 },  // 9 mask upper left
  { x: 0.58, y: 0.04, z: 0.44 },   // 10 mask upper right
  { x: -0.64, y: 0.54, z: 0.28 },  // 11 jaw left
  { x: 0.64, y: 0.54, z: 0.28 },   // 12 jaw right
  { x: 0, y: 0.98, z: 0.44 },      // 13 chin center
  { x: 0, y: 0.42, z: 0.76 },      // 14 mask apex center
];

const CRANIAL_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 7],
  [1, 3], [1, 5], [1, 7],
  [2, 4], [2, 6], [2, 7],
  [5, 7], [6, 7], [3, 5], [4, 6],
  [3, 9], [4, 10],
];

const MASK_EDGES: [number, number][] = [
  [8, 9], [8, 10], [8, 14],
  [9, 11], [10, 12],
  [9, 14], [10, 14],
  [11, 13], [12, 13],
  [11, 14], [12, 14], [13, 14],
];

export const LiveBackground: React.FC<LiveBackgroundProps> = ({ detectionMood }) => {
  const glCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const moodRef = useRef<BackgroundDetectionMood>(detectionMood);
  const mouseRef = useRef({ x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 });
  const scrollRef = useRef(0);

  useEffect(() => {
    moodRef.current = detectionMood;
  }, [detectionMood]);

  // Track pointer and normalized scroll position passively
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.targetX = e.clientX / Math.max(window.innerWidth, 1);
      mouseRef.current.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };
    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Layer 1: Raw WebGL GLSL Simplex FBM Aurora Shader
  useEffect(() => {
    const canvas = glCanvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uMoodCol = gl.getUniformLocation(program, 'u_moodColor');
    const uMoodStr = gl.getUniformLocation(program, 'u_moodStrength');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr * 0.75); // render shader slightly scaled for 60fps
      canvas.height = Math.floor(window.innerHeight * dpr * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let moodStrength = 0;
    const currentMoodRgb = [0.0, 0.898, 1.0];
    let rafId = 0;
    const startTime = performance.now();

    const drawGL = (now: number) => {
      if (document.hidden) return;
      gl.useProgram(program);

      const m = moodRef.current;
      let targetRgb = [0.0, 0.898, 1.0];
      let targetStr = 0.0;
      if (m === 'mask') {
        targetRgb = [0.0, 1.0, 0.616]; // #00FF9D
        targetStr = 0.9;
      } else if (m === 'nomask') {
        targetRgb = [1.0, 0.302, 0.427]; // #FF4D6D
        targetStr = 0.9;
      } else if (m === 'warn') {
        targetRgb = [1.0, 0.757, 0.27]; // #FFC145
        targetStr = 0.7;
      }

      for (let i = 0; i < 3; i++) {
        currentMoodRgb[i] += (targetRgb[i] - currentMoodRgb[i]) * 0.05;
      }
      moodStrength += (targetStr - moodStrength) * 0.05;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      gl.uniform1f(uTime, prefersReduced ? 4.0 : (now - startTime) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseRef.current.x, 1.0 - mouseRef.current.y);
      gl.uniform1f(uScroll, scrollRef.current);
      gl.uniform3f(uMoodCol, currentMoodRgb[0], currentMoodRgb[1], currentMoodRgb[2]);
      gl.uniform1f(uMoodStr, moodStrength);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawGL);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && !prefersReduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(drawGL);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(drawGL);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Layers 2, 3 & 4: Neural particle network, 3D wireframe face/mask mesh, radar pulses & scan sweep
  useEffect(() => {
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
    const nodeCount = prefersReduced ? 45 : isMobile || lowCores ? 65 : 135;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      depth: number;
    }

    const particles: Particle[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1 + Math.random() * 1.4,
      depth: 0.4 + Math.random() * 0.6,
    }));

    let rotY = 0;
    let rotX = 0;
    let rafId = 0;
    const start = performance.now();

    const drawOverlay = (now: number) => {
      if (document.hidden) return;
      const elapsed = (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const mood = moodRef.current;
      const accentRgb =
        mood === 'mask'
          ? '0, 255, 157'
          : mood === 'nomask'
          ? '255, 77, 109'
          : mood === 'warn'
          ? '255, 193, 69'
          : '0, 229, 255';

      const mx = mouseRef.current.x * width;
      const my = mouseRef.current.y * height;

      // Layer 4a: Subtle Radar Pulse Rings
      const radarX = width * 0.78;
      const radarY = height * 0.34;
      for (let i = 0; i < 3; i++) {
        const phase = ((prefersReduced ? 0.35 : elapsed * 0.22) + i * 0.33) % 1;
        const radius = 60 + phase * (isMobile ? 160 : 280);
        const alpha = (1 - phase) * 0.09;
        ctx.beginPath();
        ctx.arc(radarX, radarY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Layer 4b: Occasional Horizontal Scan Line
      if (!prefersReduced) {
        const scanCycle = (elapsed * 0.14) % 1;
        if (scanCycle < 0.55) {
          const sy = (scanCycle / 0.55) * height;
          const grad = ctx.createLinearGradient(0, sy - 2, width, sy + 2);
          grad.addColorStop(0, 'rgba(0, 229, 255, 0)');
          grad.addColorStop(0.5, `rgba(${accentRgb}, 0.14)`);
          grad.addColorStop(1, 'rgba(124, 77, 255, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, sy, width, 1.5);
        }
      }

      // Layer 2: Neural Particle Network with mouse repel & connecting edges
      const linkDist = isMobile ? 95 : 125;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Mouse repel inside 130px radius
          const dx = p.x - mx;
          const dy = p.y - my;
          const dSq = dx * dx + dy * dy;
          if (dSq < 16900 && dSq > 1) {
            const dist = Math.sqrt(dSq);
            const force = (130 - dist) / 130;
            p.x += (dx / dist) * force * 1.4;
            p.y += (dy / dist) * force * 1.4;
          }
        }

        const parallaxX = p.x + (mouseRef.current.x - 0.5) * -18 * p.depth;
        const parallaxY = p.y + (mouseRef.current.y - 0.5) * -18 * p.depth;

        ctx.beginPath();
        ctx.arc(parallaxX, parallaxY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb}, ${(0.22 * p.depth).toFixed(2)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const lx = parallaxX - (q.x + (mouseRef.current.x - 0.5) * -18 * q.depth);
          const ly = parallaxY - (q.y + (mouseRef.current.y - 0.5) * -18 * q.depth);
          const distSq = lx * lx + ly * ly;
          if (distSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / linkDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(parallaxX, parallaxY);
            ctx.lineTo(
              q.x + (mouseRef.current.x - 0.5) * -18 * q.depth,
              q.y + (mouseRef.current.y - 0.5) * -18 * q.depth
            );
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // Layer 3: Slowly Rotating 3D Wireframe Face & Mask Mesh (scales/fades smoothly per scroll section)
      const scrollFade = Math.max(0.18, 1 - scrollRef.current * 0.95);
      if (scrollFade > 0.05) {
        const targetRotY = (mouseRef.current.x - 0.5) * 0.65 + (prefersReduced ? 0.25 : elapsed * 0.25);
        const targetRotX = (mouseRef.current.y - 0.5) * 0.38;
        rotY += (targetRotY - rotY) * 0.05;
        rotX += (targetRotX - rotX) * 0.05;

        const meshScale = (isMobile ? 95 : 155) * (1 - scrollRef.current * 0.2);
        const cx = isMobile ? width * 0.5 : width * 0.78;
        const cy = isMobile ? height * 0.34 : height * 0.42;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const projected = FACE_VERTICES.map((v) => {
          const x1 = v.x * cosY - v.z * sinY;
          const z1 = v.x * sinY + v.z * cosY;
          const y2 = v.y * cosX - z1 * sinX;
          const z2 = v.y * sinX + z1 * cosX;
          const perspective = 3.2 / (3.2 - z2);
          return {
            px: cx + x1 * meshScale * perspective,
            py: cy + y2 * meshScale * perspective,
          };
        });

        // Cranial wireframe edges (subtle violet/white)
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = `rgba(124, 77, 255, ${(0.22 * scrollFade).toFixed(3)})`;
        ctx.beginPath();
        for (const [a, b] of CRANIAL_EDGES) {
          ctx.moveTo(projected[a].px, projected[a].py);
          ctx.lineTo(projected[b].px, projected[b].py);
        }
        ctx.stroke();

        // Respiratory Mask Shield mesh edges (bright reactive cyan/ok/bad glow)
        ctx.lineWidth = 1.35;
        ctx.strokeStyle = `rgba(${accentRgb}, ${(0.45 * scrollFade).toFixed(3)})`;
        ctx.beginPath();
        for (const [a, b] of MASK_EDGES) {
          ctx.moveTo(projected[a].px, projected[a].py);
          ctx.lineTo(projected[b].px, projected[b].py);
        }
        ctx.stroke();

        // Vertex landmark glowing nodes
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const isMaskVertex = i >= 8;
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, isMaskVertex ? 2.4 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = isMaskVertex
            ? `rgba(${accentRgb}, ${(0.75 * scrollFade).toFixed(3)})`
            : `rgba(245, 247, 255, ${(0.35 * scrollFade).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawOverlay);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && !prefersReduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(drawOverlay);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(drawOverlay);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Static fallback radial aurora when WebGL fails */}
      {webglFailed ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 25% 20%, rgba(0, 229, 255, 0.14), transparent 65%), radial-gradient(ellipse 65% 50% at 80% 35%, rgba(124, 77, 255, 0.16), transparent 65%), #070B14',
          }}
        />
      ) : (
        <canvas ref={glCanvasRef} className="absolute inset-0 w-full h-full" />
      )}

      {/* Neural network, 3D wireframe mesh & radar pulses */}
      <canvas ref={overlayCanvasRef} className="absolute inset-0 w-full h-full" />

      {/* Floating depth glass orbs */}
      <div
        className="hidden md:block absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full opacity-25 blur-[90px]"
        style={{ background: 'radial-gradient(circle, rgba(0, 229, 255, 0.55), transparent 70%)' }}
      />
      <div
        className="hidden md:block absolute bottom-[-10%] right-[-5%] w-[420px] h-[420px] rounded-full opacity-20 blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(124, 77, 255, 0.55), transparent 70%)' }}
      />

      {/* 1px subtle edge-faded tech grid & 3% film grain */}
      <div className="absolute inset-0 tech-grid-overlay" />
      <div className="absolute inset-0 film-grain-overlay" />
    </div>
  );
};
