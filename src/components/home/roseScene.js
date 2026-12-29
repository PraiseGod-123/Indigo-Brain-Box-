import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const MODEL_URL = '/models/rose.glb';

const GOLDEN = (137.5 * Math.PI) / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const COLS = 24;
const ROWS = 24;

// ---------- The rose built in code ----------

// Bends one petal into shape. i is its place in the spiral (0 = innermost),
// n the number of petals, bloom 0 (bud) to 1 (open).
function shapePetal(geo, i, n, bloom) {
  const t = i / (n - 1);
  const open = smooth(Math.min(1, Math.max(0, bloom * 1.25 - (1 - t) * 0.25)));
  const L = lerp(0.78, 1.02, Math.pow(t, 0.7));
  const W = lerp(0.5, 0.74, t);
  const tilt = lerp(0.03, 0.16, t) + open * 0.72 * Math.pow(t, 2.4);
  const curl = open * lerp(0.15, 0.95, Math.pow(t, 1.6));
  const cup = lerp(0.85, 0.34, Math.pow(t, 0.8));
  const roll = open * lerp(0, 0.12, t);
  const phi = i * GOLDEN;
  const r0 = lerp(0.01, 0.13, t);
  const y0 = -0.1 * t;
  const pos = geo.attributes.position;
  for (let yi = 0; yi <= ROWS; yi += 1) {
    const v = yi / ROWS;
    // walk up the petal's spine, bending outward as it goes
    let r = r0;
    let y = y0;
    let th = tilt;
    for (let s = 0; s < 12; s += 1) {
      th = tilt + curl * Math.pow((v * s) / 12, 2.6);
      r += (Math.sin(th) * L * v) / 12;
      y += (Math.cos(th) * L * v) / 12;
    }
    // narrow at the base, broad and rounded at the top
    const prof = v < 0.72 ? Math.pow(Math.sin(((v / 0.72) * Math.PI) / 2), 0.75) : Math.sqrt(Math.max(0, 1 - ((v - 0.72) / 0.28) ** 2));
    const width = W * L * (0.06 + 0.94 * prof);
    for (let xi = 0; xi <= COLS; xi += 1) {
      const u = xi / COLS - 0.5;
      const e = (2 * u) ** 2;
      const ripple = Math.sin(u * 18 + i * 1.7) * 0.012 * L * v * v;
      // the edges curve in towards the centre, easing off near the top, where they roll back
      const c = cup * e * width * 0.9 * (1 - 0.55 * v * v) - roll * e * Math.pow(v, 3) * L + ripple;
      const rr = r - Math.cos(th) * c;
      const yy = y + Math.sin(th) * c;
      const x = u * width * 2;
      pos.setXYZ(yi * (COLS + 1) + xi, Math.cos(phi) * rr - Math.sin(phi) * x, yy, Math.sin(phi) * rr + Math.cos(phi) * x);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

// Near-black indigo at the base, deep indigo higher up, bright indigo where the edges catch the light.
function colourPetal(geo, i, n) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const t = i / (n - 1);
  const base = new THREE.Color('#05031a');
  const mid = new THREE.Color('#141052').lerp(new THREE.Color('#1f1878'), t);
  const tip = new THREE.Color('#3b32ac');
  const edge = new THREE.Color('#8d85f0');
  const c = new THREE.Color();
  for (let k = 0; k < pos.count; k += 1) {
    const v = Math.floor(k / (COLS + 1)) / ROWS;
    const u = (k % (COLS + 1)) / COLS - 0.5;
    if (v < 0.55) c.copy(base).lerp(mid, Math.pow(v / 0.55, 0.8));
    else c.copy(mid).lerp(tip, (v - 0.55) / 0.45);
    const rim = Math.min(1, Math.pow(Math.abs(2 * u), 6) * 0.6 + Math.pow(Math.max(0, v - 0.86) / 0.14, 2) * 0.55);
    c.lerp(edge, rim * 0.75);
    colors.set([c.r, c.g, c.b], k * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

function petalMaterial(extra = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: 0.55,
    sheen: 0.8,
    sheenColor: new THREE.Color('#8f88ff'),
    sheenRoughness: 0.35,
    side: THREE.DoubleSide,
    ...extra,
  });
}

function buildCodeRose(group) {
  const N = 22;
  const material = petalMaterial({ vertexColors: true });
  const petals = [];
  for (let i = 0; i < N; i += 1) {
    const geo = new THREE.PlaneGeometry(1, 1, COLS, ROWS);
    colourPetal(geo, i, N);
    shapePetal(geo, i, N, 0);
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    petals.push(geo);
  }

  // the green hip and the top of the stem, which the drawn stem below runs into
  const green = new THREE.MeshStandardMaterial({ color: '#3f7a60', roughness: 0.5 });
  const hip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), green);
  hip.position.y = -0.06;
  hip.scale.set(1, 0.9, 1);
  group.add(hip);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.32, 14), green);
  neck.position.y = -0.2;
  group.add(neck);

  // the green cup of sepals under the flower
  const sepalMat = new THREE.MeshStandardMaterial({ color: '#2b5a45', roughness: 0.5, side: THREE.DoubleSide });
  for (let k = 0; k < 5; k += 1) {
    const s = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.55, 6, 1, true), sepalMat);
    const a = (k / 5) * Math.PI * 2 + 0.3;
    s.position.set(Math.cos(a) * 0.18, -0.08, Math.sin(a) * 0.18);
    s.lookAt(Math.cos(a) * 1.4, -0.6, Math.sin(a) * 1.4);
    s.rotateX(Math.PI / 2);
    group.add(s);
  }

  // dew drops on the outer petals, shown once the rose is open
  const dropMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0, transmission: 1, thickness: 0.05, ior: 1.33, transparent: true, envMapIntensity: 1.6 });
  const drops = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let k = 0; k < 14; k += 1) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.022 + rnd() * 0.02, 16, 12), dropMat);
    d.userData = { petal: N - 1 - Math.floor(rnd() * 10), u: Math.floor(4 + rnd() * 17), v: Math.floor(9 + rnd() * 12) };
    d.scale.y = 0.75;
    group.add(d);
    drops.push(d);
  }

  return (bloom) => {
    petals.forEach((geo, i) => shapePetal(geo, i, N, bloom));
    drops.forEach((d) => {
      const geo = petals[d.userData.petal];
      const idx = d.userData.v * (COLS + 1) + d.userData.u;
      const p = geo.attributes.position;
      const nm = geo.attributes.normal;
      d.position.set(p.getX(idx) + nm.getX(idx) * 0.02, p.getY(idx) + nm.getY(idx) * 0.02, p.getZ(idx) + nm.getZ(idx) * 0.02);
      d.visible = bloom > 0.85;
    });
  };
}

// ---------- A rose model from a file ----------

// Petals become indigo velvet; green parts (stem, leaves) become a deep teal.
function restyleModel(root) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const old = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    const c = old?.color ? old.color.clone() : new THREE.Color('#ffffff');
    const hsl = {};
    c.getHSL(hsl);
    const green = hsl.h > 0.17 && hsl.h < 0.5 && hsl.s > 0.15;
    obj.material = green
      ? new THREE.MeshStandardMaterial({ color: '#16302a', roughness: 0.55, normalMap: old?.normalMap || null, side: THREE.DoubleSide })
      : petalMaterial({ color: '#2a2190', normalMap: old?.normalMap || null, roughnessMap: old?.roughnessMap || null });
  });
}

async function loadModelRose(group) {
  const gltf = await new GLTFLoader().loadAsync(MODEL_URL);
  const model = gltf.scene;
  restyleModel(model);
  // fit it: about 2.6 tall, standing on the stone at the bottom of the frame
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const k = 2.6 / Math.max(size.y, 1e-6);
  model.scale.setScalar(k);
  box.setFromObject(model);
  const centre = box.getCenter(new THREE.Vector3());
  model.position.set(-centre.x, -1.6 - box.min.y, -centre.z);
  group.add(model);

  if (gltf.animations.length) {
    // the model knows how to bloom: scrub its own animation
    const mixer = new THREE.AnimationMixer(model);
    const clip = gltf.animations[0];
    const action = mixer.clipAction(clip);
    action.play();
    action.paused = true;
    return (bloom) => {
      action.time = clip.duration * bloom;
      mixer.update(0);
    };
  }
  // a still model: open it by growing and turning it into place
  return (bloom) => {
    const s = 0.35 + 0.65 * smooth(bloom);
    group.scale.setScalar(s);
    group.position.y = -1.6 * (1 - s);
  };
}

// ---------- The scene ----------

export async function createRoseScene(canvas, { width, height, useModel = true, onModel } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.28;

  const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 50);
  // framed so the rose's base lands on the top of the stem, and the frame's bottom on the stone
  camera.position.set(0, 1.7, 8.0);
  camera.lookAt(0, 0.62, 0);

  scene.add(new THREE.AmbientLight('#3a2060', 0.6));
  const key = new THREE.DirectionalLight('#fff0fa', 3.1);
  key.position.set(-2.2, 4.2, 2.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { near: 1, far: 12, left: -2, right: 2, top: 2, bottom: -2 });
  key.shadow.bias = -0.002;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight('#a9a2ff', 4.2);
  rim.position.set(2.5, 1.5, -3);
  scene.add(rim);
  const under = new THREE.PointLight('#4b3fd6', 4, 6);
  under.position.set(0, -0.6, 1.2);
  scene.add(under);

  const group = new THREE.Group();
  scene.add(group);

  let setBloom = null;
  if (useModel) {
    try {
      setBloom = await loadModelRose(group);
      onModel?.();
    } catch {
      setBloom = null; // no model file yet: build the rose in code
    }
  }
  if (!setBloom) setBloom = buildCodeRose(group);
  setBloom(0);

  return {
    setBloom,
    group,
    render: () => renderer.render(scene, camera),
    dispose: () => {
      renderer.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose?.();
        if (o.material) [].concat(o.material).forEach((m) => m.dispose());
      });
    },
  };
}