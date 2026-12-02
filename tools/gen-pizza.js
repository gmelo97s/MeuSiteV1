// Gera public/media/pizza.glb: pizza de 30 cm num prato, em escala real (metros).
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const mat = (color, roughness = 0.7, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const scene = new THREE.Scene();
const g = new THREE.Group(); g.name = 'pizza'; scene.add(g);

// prato
const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.15, 0.014, 96), mat('#f5f5f2', 0.3)); plate.position.y = 0.007; g.add(plate);
const rim = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.008, 16, 96), mat('#ffffff', 0.25)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.016; g.add(rim);
// massa, molho, queijo
const base = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.142, 0.01, 96), mat('#dca45a', 0.85)); base.position.y = 0.019; g.add(base);
const crust = new THREE.Mesh(new THREE.TorusGeometry(0.139, 0.013, 20, 120), mat('#b8742f', 0.9)); crust.rotation.x = Math.PI / 2; crust.position.y = 0.025; g.add(crust);
const sauce = new THREE.Mesh(new THREE.CylinderGeometry(0.133, 0.133, 0.004, 96), mat('#a92b17', 0.6)); sauce.position.y = 0.026; g.add(sauce);
// queijo com borda irregular
const cheeseShape = new THREE.Shape();
for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2; const r = 0.123 + Math.sin(a * 7) * 0.004 + (rnd() - 0.5) * 0.004; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? cheeseShape.lineTo(x, y) : cheeseShape.moveTo(x, y); }
const cheese = new THREE.Mesh(new THREE.ExtrudeGeometry(cheeseShape, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.002, bevelSegments: 2 }), mat('#f2cf72', 0.55));
cheese.rotation.x = -Math.PI / 2; cheese.position.y = 0.0275; g.add(cheese);
// calabresa
const pep = mat('#8f1d10', 0.5);
const spots = [];
for (let tries = 0; spots.length < 15 && tries < 400; tries++) {
  const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.1;
  const x = Math.cos(a) * r, z = Math.sin(a) * r;
  if (spots.every(([sx, sz]) => Math.hypot(sx - x, sz - z) > 0.045)) spots.push([x, z]);
}
spots.forEach(([x, z]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.02, 0.004, 32), pep); s.position.set(x, 0.0335, z); s.rotation.set((rnd() - 0.5) * 0.08, 0, (rnd() - 0.5) * 0.08); g.add(s); });
// manjericão
const basil = mat('#2f7a2a', 0.6);
for (let i = 0; i < 7; i++) { const a = rnd() * Math.PI * 2, r = 0.02 + rnd() * 0.09; const l = new THREE.Mesh(new THREE.SphereGeometry(0.012, 16, 8), basil); l.scale.set(1, 0.18, 0.55); l.position.set(Math.cos(a) * r, 0.0345, Math.sin(a) * r); l.rotation.y = rnd() * Math.PI; g.add(l); }
// bolhas de queijo
const bub = mat('#f6dc94', 0.45);
for (let i = 0; i < 18; i++) { const a = rnd() * Math.PI * 2, r = rnd() * 0.115; const b = new THREE.Mesh(new THREE.SphereGeometry(0.004 + rnd() * 0.004, 12, 8), bub); b.scale.y = 0.5; b.position.set(Math.cos(a) * r, 0.031, Math.sin(a) * r); g.add(b); }

new GLTFExporter().parse(scene, (glb) => {
  const bytes = new Uint8Array(glb); let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  window.GLB = btoa(s);
}, (e) => { window.GLBERR = String(e); }, { binary: true });
