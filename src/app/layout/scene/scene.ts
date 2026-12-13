import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { Pointer } from '../../core/pointer.service';
import { SITE } from '../../core/site.config';
import { NOISE_GLSL } from './noise.glsl';

/** Full-screen WebGL backdrop: noise-displaced iridescent orb, orbit rings, star dust. three.js is lazy-loaded. */
@Component({
  selector: 'app-scene',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
    canvas { width: 100%; height: 100%; display: block; }
  `,
})
export class Scene {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly pointer = inject(Pointer);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => void this.init());
  }

  private async init(): Promise<void> {
    const THREE = await import('three');
    const canvas = this.canvas().nativeElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motion = reduced ? 0.2 : SITE.scene.motion;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x07080a, 1);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    cam.position.z = 7;

    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 1 },
      uA: { value: new THREE.Color('#c8ff3d') },
      uB: { value: new THREE.Color('#7b5cff') },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      wireframe: SITE.scene.style === 'wireframe',
      vertexShader: NOISE_GLSL + `
        uniform float uTime; uniform float uAmp;
        varying vec3 vN; varying vec3 vV; varying float vD;
        void main() {
          vec3 p = position;
          float n = snoise(p * 0.9 + vec3(uTime * 0.22)) * 0.65 + snoise(p * 2.6 - vec3(uTime * 0.35)) * 0.18;
          n *= uAmp;
          vec3 np = p + normal * n * 0.42;
          vD = n;
          vN = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(np, 1.0);
          vV = normalize(-mv.xyz);
          gl_PointSize = 2.0;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uA; uniform vec3 uB;
        varying vec3 vN; varying vec3 vV; varying float vD;
        void main() {
          float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
          vec3 iri = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 1.1 + vD * 0.8 + uTime * 0.04));
          vec3 base = mix(vec3(0.015, 0.017, 0.022), uB * 0.35, smoothstep(-0.4, 0.6, vD));
          vec3 col = base + mix(uA, iri, 0.5) * f * 1.5;
          float band = smoothstep(0.92, 1.0, abs(sin(vD * 28.0)));
          col += uA * band * 0.35 * (0.3 + f);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });

    const geo = new THREE.IcosahedronGeometry(1.45, innerWidth < 800 ? 40 : 72);
    const group = new THREE.Group();
    const blob = new THREE.Mesh(geo, mat);
    const pts = new THREE.Points(geo, mat);
    blob.visible = SITE.scene.style !== 'particles';
    pts.visible = SITE.scene.style === 'particles';
    group.add(blob, pts);

    const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.004, 6, 240), new THREE.MeshBasicMaterial({ color: 0xc8ff3d, transparent: true, opacity: 0.55 }));
    r1.rotation.x = 1.25;
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.003, 6, 240), new THREE.MeshBasicMaterial({ color: 0xeceef0, transparent: true, opacity: 0.2 }));
    r2.rotation.set(1.7, 0.5, 0);
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), new THREE.MeshBasicMaterial({ color: 0xc8ff3d }));
    group.add(r1, r2, sat);
    scene.add(group);

    const N = 2600;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 3.5 + Math.random() * 9, t = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(ph) - 3;
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x9aa3ad, size: 0.022, transparent: true, opacity: 0.7 }));
    scene.add(dust);

    const resize = () => {
      renderer.setSize(innerWidth, innerHeight, false);
      cam.aspect = innerWidth / innerHeight;
      cam.updateProjectionMatrix();
    };
    resize();
    addEventListener('resize', resize);

    let raf = 0, last = performance.now(), vel = 0;
    let px = this.pointer.x, py = this.pointer.y;
    const sm = { x: 0, y: 0, s: 0 };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { x, y } = this.pointer;
      vel += (Math.hypot(x - px, y - py) * 0.004 - vel) * 0.08;
      px = x; py = y;
      sm.x += (x / innerWidth - 0.5 - sm.x) * 0.05;
      sm.y += (y / innerHeight - 0.5 - sm.y) * 0.05;
      sm.s += (scrollY / innerHeight - sm.s) * 0.08;

      uniforms.uTime.value += dt * motion;
      uniforms.uAmp.value = 0.9 + Math.min(vel, 1.2) * motion + Math.sin(sm.s * 2) * 0.25;

      const wide = innerWidth > 800;
      const tx = wide ? Math.sin(Math.min(sm.s, 3) * 1.2) * 2.1 : 0;
      group.position.x += (tx - group.position.x) * 0.06;
      group.position.y = -sm.s * 0.15 + Math.sin(now * 0.0006) * 0.08;
      group.scale.setScalar((wide ? 1 : 0.7) * (1 - Math.min(sm.s, 4) * 0.06));
      group.rotation.y += dt * 0.12 * motion;
      group.rotation.x = sm.y * 0.5;
      r1.rotation.z += dt * 0.3;
      r2.rotation.z -= dt * 0.18;
      const a = now * 0.0008;
      sat.position.set(Math.cos(a) * 2.25, Math.sin(a) * 2.25 * Math.cos(1.25), Math.sin(a) * 2.25 * Math.sin(1.25));
      dust.rotation.y += dt * 0.015;
      dust.rotation.x = sm.s * 0.15;
      cam.position.x += (sm.x * 1.2 - cam.position.x) * 0.05;
      cam.position.y += (-sm.y * 0.8 - cam.position.y) * 0.05;
      cam.lookAt(0, 0, 0);

      renderer.render(scene, cam);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      geo.dispose(); dg.dispose(); mat.dispose(); renderer.dispose();
    });
  }
}
