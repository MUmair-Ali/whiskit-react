import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const FINISH_PRESETS = {
  brass: {
    id: 'brass',
    label: 'Brushed Brass',
    swatch: '#d6a458',
    metalColor: 0xd9a85a,
    wireColor: 0xe6c382,
    handleColor: 0x241a13,
    roughness: 0.22,
    metalness: 0.94,
    bowlColor: 0xe9e1d3,
    bowlInnerColor: 0xf4eadb,
    rimColor: 0xd6a458,
  },
  copper: {
    id: 'copper',
    label: 'Aged Copper',
    swatch: '#c86f43',
    metalColor: 0xcf7548,
    wireColor: 0xe08d63,
    handleColor: 0x1d1613,
    roughness: 0.26,
    metalness: 0.92,
    bowlColor: 0xdfd5c7,
    bowlInnerColor: 0xefe3d0,
    rimColor: 0xc86f43,
  },
  steel: {
    id: 'steel',
    label: 'Satin Steel',
    swatch: '#c9ccd1',
    metalColor: 0xcdd1d6,
    wireColor: 0xdce0e5,
    handleColor: 0x2d241c,
    roughness: 0.2,
    metalness: 0.96,
    bowlColor: 0xedeae4,
    bowlInnerColor: 0xf7f4ef,
    rimColor: 0xff8c1a,
  },
  charcoal: {
    id: 'charcoal',
    label: 'Matte Obsidian',
    swatch: '#2e2b28',
    metalColor: 0x36322f,
    wireColor: 0x4b4540,
    handleColor: 0x171412,
    roughness: 0.44,
    metalness: 0.72,
    bowlColor: 0x282420,
    bowlInnerColor: 0x3c342c,
    rimColor: 0xff8c1a,
  },
};

function detectSoftwareWebGL() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedTexture(maxAniso, isColor = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = isColor ? '#f0f0f0' : '#808080';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 1400; i++) {
    const y = Math.random() * 512;
    const alpha = 0.03 + Math.random() * 0.09;
    const shade = Math.random() > 0.5 ? 255 : 0;
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},${alpha})`;
    ctx.lineWidth = 0.6 + Math.random() * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + (Math.random() - 0.5) * 4);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  tex.anisotropy = maxAniso;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return tex;
}

function createCeramicSpeckleTexture(maxAniso) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ece5d8';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle lathe wheel rings
  for (let y = 0; y < 512; y += 3) {
    const v = 232 + Math.floor(Math.sin(y * 0.14) * 6 + (Math.random() - 0.5) * 4);
    ctx.fillStyle = `rgba(${v},${v - 6},${v - 16},0.35)`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Artisanal stoneware flecks
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 0.5 + Math.random() * 1.5;
    ctx.fillStyle = `rgba(92,76,60,${0.08 + Math.random() * 0.22})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = maxAniso;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  grad.addColorStop(0, 'rgba(0,0,0,0.48)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.18)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Smooth keyframes for the persistent 3D Whisk & Bowl across scroll progress [0..1]
const POSE_KEYS = [
  { t: 0.0, x: 1.55, y: 0.1, z: 0.0, rx: 0.24, ry: 0.35, rz: -0.34, s: 1.05, bowlY: -1.55, bowlTilt: 0.2, bowlOpacity: 1.0, bg: 0.0 },
  { t: 0.22, x: -1.3, y: 0.18, z: 0.45, rx: 0.52, ry: 1.65, rz: 0.62, s: 1.12, bowlY: -2.05, bowlTilt: 0.38, bowlOpacity: 0.9, bg: 0.15 },
  { t: 0.42, x: 1.65, y: 0.12, z: -0.5, rx: 0.18, ry: 2.95, rz: -0.25, s: 0.94, bowlY: -1.75, bowlTilt: 0.16, bowlOpacity: 0.85, bg: 1.0 },
  { t: 0.62, x: 0.0, y: 0.08, z: 0.55, rx: 0.36, ry: 4.15, rz: -0.18, s: 1.18, bowlY: -2.15, bowlTilt: 0.28, bowlOpacity: 0.6, bg: 0.0 },
  { t: 0.82, x: 2.55, y: -0.25, z: -2.3, rx: 0.28, ry: 5.2, rz: 0.48, s: 0.68, bowlY: -2.25, bowlTilt: 0.18, bowlOpacity: 0.3, bg: 1.0 },
  { t: 1.0, x: 1.52, y: 0.06, z: 0.15, rx: 0.2, ry: 6.28, rz: -0.24, s: 1.06, bowlY: -1.52, bowlTilt: 0.22, bowlOpacity: 1.0, bg: 0.0 },
];

// Reusable math objects (zero GC in render loop)
const _colorDark = new THREE.Color(0x12100d);
const _colorLight = new THREE.Color(0xfaf7f2);
const _colorTemp = new THREE.Color();
const _poseOut = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, bowlY: -1.5, bowlTilt: 0.2, bowlOpacity: 1, bg: 0 };
const _dummy = new THREE.Object3D();

function samplePose(progress, isMobile) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  let a = POSE_KEYS[0];
  let b = POSE_KEYS[POSE_KEYS.length - 1];
  for (let i = 0; i < POSE_KEYS.length - 1; i++) {
    if (p >= POSE_KEYS[i].t && p <= POSE_KEYS[i + 1].t) {
      a = POSE_KEYS[i];
      b = POSE_KEYS[i + 1];
      break;
    }
  }
  const span = Math.max(b.t - a.t, 0.0001);
  const raw = (p - a.t) / span;
  const k = raw * raw * (3 - 2 * raw); // smoothstep

  const mobileScale = isMobile ? 0.68 : 1;
  const mobileX = isMobile ? 0.35 : 1;

  _poseOut.x = THREE.MathUtils.lerp(a.x, b.x, k) * mobileX;
  _poseOut.y = THREE.MathUtils.lerp(a.y, b.y, k) + (isMobile ? -0.1 : 0);
  _poseOut.z = THREE.MathUtils.lerp(a.z, b.z, k);
  _poseOut.rx = THREE.MathUtils.lerp(a.rx, b.rx, k);
  _poseOut.ry = THREE.MathUtils.lerp(a.ry, b.ry, k);
  _poseOut.rz = THREE.MathUtils.lerp(a.rz, b.rz, k);
  _poseOut.s = THREE.MathUtils.lerp(a.s, b.s, k) * mobileScale;
  _poseOut.bowlY = THREE.MathUtils.lerp(a.bowlY, b.bowlY, k);
  _poseOut.bowlTilt = THREE.MathUtils.lerp(a.bowlTilt, b.bowlTilt, k);
  _poseOut.bowlOpacity = THREE.MathUtils.lerp(a.bowlOpacity, b.bowlOpacity, k);
  _poseOut.bg = THREE.MathUtils.lerp(a.bg, b.bg, k);
  return _poseOut;
}

export function createWhiskScene(container, options = {}) {
  const {
    scrollProgressRef,
    pointerRef,
    explodeRef,
    orbitYawRef,
    reducedMotion = false,
    onContextLost,
  } = options;

  const isSoftwareGl = detectSoftwareWebGL();
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x12100d, 0.045);

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
  camera.position.set(0, 0.25, 7.6);
  camera.lookAt(0, 0, 0);

  // Studio PMREM reflection environment
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const brushedRoughTex = createBrushedTexture(maxAniso, false);
  const ceramicTex = createCeramicSpeckleTexture(maxAniso);
  const shadowTex = createContactShadowTexture();

  // Balanced 3-point warm/cool studio lighting
  const hemiLight = new THREE.HemisphereLight(0xe4edf5, 0x2e2318, 0.85);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.3);
  keyLight.position.set(5, 7, 6);
  keyLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff9c3f, 1.85);
  rimLight.position.set(-5.5, 3.2, -5.0);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xcddbee, 0.9);
  fillLight.position.set(-4.5, -2.0, 4.0);
  scene.add(fillLight);

  // Materials library
  const initialPreset = FINISH_PRESETS.brass;
  const metalMat = new THREE.MeshPhysicalMaterial({
    color: initialPreset.metalColor,
    metalness: initialPreset.metalness,
    roughness: initialPreset.roughness,
    roughnessMap: brushedRoughTex,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
  });

  const wireMat = new THREE.MeshPhysicalMaterial({
    color: initialPreset.wireColor,
    metalness: initialPreset.metalness,
    roughness: Math.max(0.14, initialPreset.roughness - 0.04),
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
  });

  const handleMat = new THREE.MeshStandardMaterial({
    color: initialPreset.handleColor,
    roughness: 0.62,
    metalness: 0.08,
    roughnessMap: brushedRoughTex,
  });

  const ceramicOuterMat = new THREE.MeshStandardMaterial({
    color: initialPreset.bowlColor,
    map: ceramicTex,
    roughness: 0.78,
    metalness: 0.02,
  });

  const ceramicInnerMat = new THREE.MeshPhysicalMaterial({
    color: initialPreset.bowlInnerColor,
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });

  const rimMat = new THREE.MeshPhysicalMaterial({
    color: initialPreset.rimColor,
    metalness: 0.94,
    roughness: 0.18,
  });

  // --- Root Hero Stage Group ---
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  const whiskGroup = new THREE.Group();
  heroGroup.add(whiskGroup);

  const geometriesToDispose = [];
  const trackGeo = (g) => {
    geometriesToDispose.push(g);
    return g;
  };

  // 1. Turned ergonomic handle (LatheGeometry)
  const handlePts = [
    new THREE.Vector2(0.0, 2.22),
    new THREE.Vector2(0.08, 2.21),
    new THREE.Vector2(0.16, 2.13),
    new THREE.Vector2(0.2, 1.9),
    new THREE.Vector2(0.21, 1.55),
    new THREE.Vector2(0.19, 1.15),
    new THREE.Vector2(0.16, 0.78),
    new THREE.Vector2(0.145, 0.6),
    new THREE.Vector2(0.0, 0.58),
  ];
  const handleGeo = trackGeo(new THREE.LatheGeometry(handlePts, 36));
  const handleMesh = new THREE.Mesh(handleGeo, handleMat);
  handleMesh.castShadow = !isSoftwareGl;
  handleMesh.receiveShadow = !isSoftwareGl;
  whiskGroup.add(handleMesh);

  // 2. Machined brass butt cap
  const capPts = [
    new THREE.Vector2(0.0, 2.34),
    new THREE.Vector2(0.09, 2.32),
    new THREE.Vector2(0.145, 2.24),
    new THREE.Vector2(0.155, 2.16),
    new THREE.Vector2(0.0, 2.16),
  ];
  const capGeo = trackGeo(new THREE.LatheGeometry(capPts, 32));
  const capMesh = new THREE.Mesh(capGeo, metalMat);
  capMesh.castShadow = !isSoftwareGl;
  whiskGroup.add(capMesh);

  // 3. Forged hanging loop ring
  const loopGeo = trackGeo(new THREE.TorusGeometry(0.135, 0.022, 14, 36));
  const loopMesh = new THREE.Mesh(loopGeo, metalMat);
  loopMesh.position.set(0, 2.45, 0);
  loopMesh.castShadow = !isSoftwareGl;
  whiskGroup.add(loopMesh);

  // 4. Lower decorative collar trim
  const collarRingGeo = trackGeo(new THREE.TorusGeometry(0.158, 0.018, 12, 32));
  const collarRingMesh = new THREE.Mesh(collarRingGeo, rimMat);
  collarRingMesh.rotation.x = Math.PI / 2;
  collarRingMesh.position.set(0, 0.68, 0);
  whiskGroup.add(collarRingMesh);

  // 5. Machined Ferrule Bridge
  const ferrulePts = [
    new THREE.Vector2(0.0, 0.62),
    new THREE.Vector2(0.15, 0.62),
    new THREE.Vector2(0.14, 0.45),
    new THREE.Vector2(0.115, 0.25),
    new THREE.Vector2(0.105, 0.12),
    new THREE.Vector2(0.13, 0.09),
    new THREE.Vector2(0.125, 0.02),
    new THREE.Vector2(0.0, 0.02),
  ];
  const ferruleGeo = trackGeo(new THREE.LatheGeometry(ferrulePts, 32));
  const ferruleMesh = new THREE.Mesh(ferruleGeo, metalMat);
  ferruleMesh.castShadow = !isSoftwareGl;
  whiskGroup.add(ferruleMesh);

  // 6. Inner compression pin core (revealed during exploded view!)
  const coreGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.045, 0.72, 20));
  const coreMesh = new THREE.Mesh(coreGeo, rimMat);
  coreMesh.position.set(0, 0.08, 0);
  whiskGroup.add(coreMesh);

  // 7. 8 interlocking balloon-whisk wire tines (individually groupable for exploded view)
  const tineGroups = [];
  const tineCount = 8;
  for (let i = 0; i < tineCount; i++) {
    const angle = (i / tineCount) * Math.PI;
    const widthSpread = 0.56 + (i % 2) * 0.12;
    const depthTip = -2.02 - (i % 2) * 0.12;

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, 0.08, 0.0),
      new THREE.Vector3(0.16, -0.35, 0.0),
      new THREE.Vector3(widthSpread * 0.85, -1.05, 0.04),
      new THREE.Vector3(widthSpread, -1.55, 0.0),
      new THREE.Vector3(widthSpread * 0.65, depthTip + 0.12, -0.02),
      new THREE.Vector3(0.0, depthTip, 0.0),
      new THREE.Vector3(-widthSpread * 0.65, depthTip + 0.12, 0.02),
      new THREE.Vector3(-widthSpread, -1.55, 0.0),
      new THREE.Vector3(-widthSpread * 0.85, -1.05, -0.04),
      new THREE.Vector3(-0.16, -0.35, 0.0),
      new THREE.Vector3(-0.06, 0.08, 0.0),
    ]);

    const tineGeo = trackGeo(new THREE.TubeGeometry(curve, 64, 0.021, 10, false));
    const tineMesh = new THREE.Mesh(tineGeo, wireMat);
    tineMesh.castShadow = !isSoftwareGl;

    const tineHolder = new THREE.Group();
    tineHolder.rotation.y = angle;
    tineHolder.add(tineMesh);
    whiskGroup.add(tineHolder);
    tineGroups.push({ holder: tineHolder, angle, index: i });
  }

  // --- Secondary Form: Sculptural Stoneware Mixing Bowl ---
  const bowlGroup = new THREE.Group();
  heroGroup.add(bowlGroup);

  const outerBowlPts = [
    new THREE.Vector2(0.0, -0.58),
    new THREE.Vector2(0.85, -0.58),
    new THREE.Vector2(0.92, -0.49),
    new THREE.Vector2(1.38, -0.34),
    new THREE.Vector2(1.82, -0.02),
    new THREE.Vector2(2.04, 0.42),
    new THREE.Vector2(2.08, 0.56),
    new THREE.Vector2(2.01, 0.61),
    new THREE.Vector2(1.94, 0.56),
  ];
  const outerBowlGeo = trackGeo(new THREE.LatheGeometry(outerBowlPts, 48));
  const outerBowlMesh = new THREE.Mesh(outerBowlGeo, ceramicOuterMat);
  outerBowlMesh.castShadow = !isSoftwareGl;
  outerBowlMesh.receiveShadow = !isSoftwareGl;
  bowlGroup.add(outerBowlMesh);

  const innerBowlPts = [
    new THREE.Vector2(1.94, 0.56),
    new THREE.Vector2(1.86, 0.36),
    new THREE.Vector2(1.62, -0.06),
    new THREE.Vector2(1.16, -0.36),
    new THREE.Vector2(0.62, -0.47),
    new THREE.Vector2(0.0, -0.49),
  ];
  const innerBowlGeo = trackGeo(new THREE.LatheGeometry(innerBowlPts, 48));
  innerBowlGeo.scale(1, 1, 1);
  // Flip inner bowl to face upward inside cavity
  innerBowlGeo.computeVertexNormals();
  const innerBowlMatDouble = ceramicInnerMat.clone();
  innerBowlMatDouble.side = THREE.DoubleSide;
  const innerBowlMesh = new THREE.Mesh(innerBowlGeo, innerBowlMatDouble);
  innerBowlMesh.receiveShadow = !isSoftwareGl;
  bowlGroup.add(innerBowlMesh);

  // Subtle metallic accent ring floating cleanly at bowl lip
  const bowlRimGeo = trackGeo(new THREE.TorusGeometry(2.02, 0.02, 12, 72));
  const bowlRimMesh = new THREE.Mesh(bowlRimGeo, rimMat);
  bowlRimMesh.rotation.x = Math.PI / 2;
  bowlRimMesh.position.y = 0.62;
  bowlGroup.add(bowlRimMesh);

  // Contact shadow disc grounded under bowl
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(5.6, 5.6));
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.45,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.66;
  bowlGroup.add(shadowPlane);

  // --- Tertiary Accent: Instanced Botanical Spice / Saffron Nodes ---
  const spiceCount = 42;
  const spiceGeo = trackGeo(new THREE.IcosahedronGeometry(0.055, 1));
  const spiceMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.18,
  });
  const spiceMesh = new THREE.InstancedMesh(spiceGeo, spiceMat, spiceCount);
  const spiceSeeds = [];
  const palette = [
    new THREE.Color(0xff8c1a),
    new THREE.Color(0xd6a458),
    new THREE.Color(0x4f7b4e),
    new THREE.Color(0xe6dcc8),
  ];
  for (let i = 0; i < spiceCount; i++) {
    const seed = {
      angle: (i / spiceCount) * Math.PI * 2 + Math.random() * 0.4,
      radius: 2.3 + Math.random() * 2.1,
      yBase: (Math.random() - 0.5) * 4.4,
      speed: 0.08 + Math.random() * 0.14,
      scale: 0.45 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
    };
    spiceSeeds.push(seed);
    spiceMesh.setColorAt(i, palette[i % palette.length]);
    _dummy.position.set(Math.cos(seed.angle) * seed.radius, seed.yBase, Math.sin(seed.angle) * seed.radius * 0.6);
    _dummy.scale.setScalar(seed.scale);
    _dummy.updateMatrix();
    spiceMesh.setMatrixAt(i, _dummy.matrix);
  }
  spiceMesh.instanceColor.needsUpdate = true;
  spiceMesh.instanceMatrix.needsUpdate = true;
  spiceMesh.computeBoundingSphere();
  heroGroup.add(spiceMesh);

  if (!isSoftwareGl) {
    renderer.compile(scene, camera);
  }

  let currentFinish = 'brass';
  function setFinish(finishKey) {
    const preset = FINISH_PRESETS[finishKey];
    if (!preset || finishKey === currentFinish) return;
    currentFinish = finishKey;
    metalMat.color.setHex(preset.metalColor);
    metalMat.metalness = preset.metalness;
    metalMat.roughness = preset.roughness;
    wireMat.color.setHex(preset.wireColor);
    wireMat.metalness = preset.metalness;
    wireMat.roughness = Math.max(0.14, preset.roughness - 0.04);
    handleMat.color.setHex(preset.handleColor);
    ceramicOuterMat.color.setHex(preset.bowlColor);
    innerBowlMatDouble.color.setHex(preset.bowlInnerColor);
    rimMat.color.setHex(preset.rimColor);
  }

  // Smooth state
  const current = {
    x: 1.55,
    y: 0.1,
    z: 0,
    rx: 0.24,
    ry: 0.35,
    rz: -0.34,
    s: 1.05,
    bowlY: -1.55,
    bowlTilt: 0.2,
    explode: 0,
    px: 0,
    py: 0,
    orbit: 0,
  };

  let frameId = 0;
  let lastTime = performance.now();
  let disposed = false;

  function renderFrame(now) {
    if (disposed) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const elapsed = now * 0.001;

    const w = container.clientWidth || window.innerWidth;
    const isMobile = w < 900;
    const scrollP = scrollProgressRef?.current ?? 0;
    const targetPose = samplePose(scrollP, isMobile);
    const targetExplode = explodeRef?.current ?? 0;
    const targetPx = pointerRef?.current?.x ?? 0;
    const targetPy = pointerRef?.current?.y ?? 0;
    const targetOrbit = orbitYawRef?.current ?? 0;

    const dampK = reducedMotion ? 18 : 6.5;
    current.x = THREE.MathUtils.damp(current.x, targetPose.x, dampK, dt);
    current.y = THREE.MathUtils.damp(current.y, targetPose.y, dampK, dt);
    current.z = THREE.MathUtils.damp(current.z, targetPose.z, dampK, dt);
    current.rx = THREE.MathUtils.damp(current.rx, targetPose.rx, dampK, dt);
    current.ry = THREE.MathUtils.damp(current.ry, targetPose.ry, dampK, dt);
    current.rz = THREE.MathUtils.damp(current.rz, targetPose.rz, dampK, dt);
    current.s = THREE.MathUtils.damp(current.s, targetPose.s, dampK, dt);
    current.bowlY = THREE.MathUtils.damp(current.bowlY, targetPose.bowlY, dampK, dt);
    current.bowlTilt = THREE.MathUtils.damp(current.bowlTilt, targetPose.bowlTilt, dampK, dt);
    current.explode = THREE.MathUtils.damp(current.explode, targetExplode, 7.5, dt);
    current.px = THREE.MathUtils.damp(current.px, targetPx, 5.0, dt);
    current.py = THREE.MathUtils.damp(current.py, targetPy, 5.0, dt);
    current.orbit = THREE.MathUtils.damp(current.orbit, targetOrbit, 6.0, dt);

    const breathe = reducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.06;
    const slowSpin = reducedMotion ? 0 : elapsed * 0.14;

    heroGroup.position.set(current.x, current.y + breathe, current.z);
    heroGroup.scale.setScalar(current.s);

    // Whisk assembly rotation combines scroll choreography + subtle cursor parallax + showcase drag
    whiskGroup.rotation.set(
      current.rx + current.py * 0.22,
      current.ry + slowSpin + current.px * 0.35 + current.orbit,
      current.rz - current.px * 0.08
    );

    // Exploded view mechanics along vertical axis & radial wire spread
    const ex = current.explode;
    handleMesh.position.y = ex * 0.65;
    capMesh.position.y = ex * 1.15;
    loopMesh.position.y = 2.45 + ex * 1.55;
    collarRingMesh.position.y = 0.68 + ex * 0.38;
    ferruleMesh.position.y = ex * 0.16;
    coreMesh.position.y = 0.08 - ex * 0.22;

    for (let i = 0; i < tineGroups.length; i++) {
      const { holder, index } = tineGroups[i];
      const stagger = 0.14 + (index % 2) * 0.08;
      holder.position.y = -ex * (0.28 + (index % 3) * 0.14);
      holder.scale.set(1 + ex * stagger, 1, 1 + ex * stagger);
    }

    // Bowl floats cleanly beneath and separates downward on explode
    bowlGroup.position.y = current.bowlY - ex * 0.52;
    bowlGroup.rotation.set(current.bowlTilt + current.py * 0.08, -slowSpin * 0.35, 0);
    bowlRimMesh.position.y = 0.62 + ex * 0.34;
    shadowPlane.position.y = -0.66 - ex * 0.12;

    // Gentle orbital drift of botanical spice particles
    for (let i = 0; i < spiceCount; i++) {
      const seed = spiceSeeds[i];
      const a = seed.angle + (reducedMotion ? 0 : elapsed * seed.speed);
      const r = seed.radius + ex * 0.45;
      _dummy.position.set(
        Math.cos(a) * r,
        seed.yBase + (reducedMotion ? 0 : Math.sin(elapsed * 0.7 + seed.phase) * 0.16),
        Math.sin(a) * r * 0.55
      );
      _dummy.rotation.set(a * 0.5, a, 0);
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      spiceMesh.setMatrixAt(i, _dummy.matrix);
    }
    spiceMesh.instanceMatrix.needsUpdate = true;

    // Shift atmospheric fog & lighting temperature smoothly across scrollytelling chapters
    _colorTemp.copy(_colorDark).lerp(_colorLight, targetPose.bg);
    scene.fog.color.copy(_colorTemp);
    hemiLight.intensity = THREE.MathUtils.lerp(0.85, 1.35, targetPose.bg);

    // Warm golden rim on Hero & Final stages; crisper architectural studio balance in mid showcase
    const midShowcaseWeight = Math.max(0, 1 - Math.abs(scrollP - 0.62) / 0.22);
    rimLight.intensity = THREE.MathUtils.lerp(1.85, 2.35, midShowcaseWeight);
    keyLight.intensity = THREE.MathUtils.lerp(2.25, 2.65, midShowcaseWeight);

    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(scheduleNext);
    } else {
      frameId = requestAnimationFrame(renderFrame);
    }
  }

  function afterDraw(cb) {
    if (disposed) return;
    const gl = renderer.getContext();
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 100);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 80);
      }
    };
    frameId = window.setTimeout(poll, 5);
  }

  function scheduleNext() {
    if (!disposed) {
      renderFrame(performance.now());
    }
  }

  function onResize() {
    if (disposed) return;
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  }

  function handleContextLost(e) {
    e.preventDefault();
    if (onContextLost) onContextLost(true);
  }

  function handleContextRestored() {
    if (onContextLost) onContextLost(false);
  }

  renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
  renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);
  window.addEventListener('resize', onResize);

  frameId = requestAnimationFrame(renderFrame);

  return {
    setFinish,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      [metalMat, wireMat, handleMat, ceramicOuterMat, ceramicInnerMat, innerBowlMatDouble, rimMat, shadowMat, spiceMat].forEach((m) =>
        m.dispose()
      );
      [brushedRoughTex, ceramicTex, shadowTex, envTex].forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
