'use strict';

/* ================================================
   VSEPR DATA DATABASE
   ================================================ */
const VSEPR_DATA = {
  AX2: {
    id: 'AX2',
    axe: 'AX₂',
    name: 'Linear',
    nameThai: 'เส้นตรง',
    bp: 2, lp: 0, sn: 2,
    electronGeom: 'Linear',
    molecularGeom: 'Linear',
    bondAngle: '180°',
    hybridization: 'sp',
    examples: ['CO₂', 'BeCl₂', 'CS₂'],
    description: 'ไม่มี Lone Pair อิเล็กตรอนจัดตัวตรงข้ามกันสนิท มุมพันธะ 180° เป็นเส้นตรงสมบูรณ์',
    positions: [[-2,0,0],[2,0,0]],
    lpPositions: []
  },
  AX3: {
    id: 'AX3',
    axe: 'AX₃',
    name: 'Trigonal Planar',
    nameThai: 'สามเหลี่ยมแบนราบ',
    bp: 3, lp: 0, sn: 3,
    electronGeom: 'Trigonal Planar',
    molecularGeom: 'Trigonal Planar',
    bondAngle: '120°',
    hybridization: 'sp²',
    examples: ['BF₃', 'SO₃', 'NO₃⁻'],
    description: 'ไม่มี Lone Pair อิเล็กตรอน 3 คู่จัดตัวในระนาบเดียว มุมพันธะ 120° สมบูรณ์',
    positions: [[2,0,0],[-1,1.732,0],[-1,-1.732,0]],
    lpPositions: []
  },
  AX4: {
    id: 'AX4',
    axe: 'AX₄',
    name: 'Tetrahedral',
    nameThai: 'ทรงสี่หน้า',
    bp: 4, lp: 0, sn: 4,
    electronGeom: 'Tetrahedral',
    molecularGeom: 'Tetrahedral',
    bondAngle: '109.5°',
    hybridization: 'sp³',
    examples: ['CH₄', 'CCl₄', 'SiF₄'],
    description: 'ไม่มี Lone Pair อิเล็กตรอน 4 คู่จัดตัวเป็นทรงสี่หน้า มุมพันธะ 109.5°',
    positions: [[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15],[-1.15,-1.15,1.15]],
    lpPositions: []
  },
  AX5: {
    id: 'AX5',
    axe: 'AX₅',
    name: 'Trigonal Bipyramidal',
    nameThai: 'พีระมิดคู่ฐานสามเหลี่ยม',
    bp: 5, lp: 0, sn: 5,
    electronGeom: 'Trigonal Bipyramidal',
    molecularGeom: 'Trigonal Bipyramidal',
    bondAngle: '90°, 120°, 180°',
    hybridization: 'sp³d',
    examples: ['PCl₅', 'AsF₅'],
    description: 'อิเล็กตรอน 5 คู่ มี 3 ตำแหน่ง Equatorial และ 2 ตำแหน่ง Axial มุมพันธะต่างกัน',
    positions: [[2,0,0],[-1,1.732,0],[-1,-1.732,0],[0,0,2],[0,0,-2]],
    lpPositions: []
  },
  AX6: {
    id: 'AX6',
    axe: 'AX₆',
    name: 'Octahedral',
    nameThai: 'ทรงแปดหน้า',
    bp: 6, lp: 0, sn: 6,
    electronGeom: 'Octahedral',
    molecularGeom: 'Octahedral',
    bondAngle: '90°, 180°',
    hybridization: 'sp³d²',
    examples: ['SF₆', 'PF₆⁻'],
    description: 'อิเล็กตรอน 6 คู่จัดตัวบนแกน ±X, ±Y, ±Z มีความสมมาตรสูงมาก มุมพันธะ 90° และ 180°',
    positions: [[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]],
    lpPositions: []
  },
  AX2E: {
    id: 'AX2E',
    axe: 'AX₂E',
    name: 'Bent',
    nameThai: 'งอ',
    bp: 2, lp: 1, sn: 3,
    electronGeom: 'Trigonal Planar',
    molecularGeom: 'Bent',
    bondAngle: '~118°',
    hybridization: 'sp²',
    examples: ['SO₂', 'O₃'],
    description: 'Lone Pair 1 คู่ใน Trigonal Planar ผลักพันธะออก มุมพันธะลดจาก 120° เหลือประมาณ 118°',
    positions: [[1.9,0.4,0],[-1.9,0.4,0]],
    lpPositions: [[0,2,0]]
  },
  AX3E: {
    id: 'AX3E',
    axe: 'AX₃E',
    name: 'Trigonal Pyramidal',
    nameThai: 'พีระมิดฐานสามเหลี่ยม',
    bp: 3, lp: 1, sn: 4,
    electronGeom: 'Tetrahedral',
    molecularGeom: 'Trigonal Pyramidal',
    bondAngle: '~107°',
    hybridization: 'sp³',
    examples: ['NH₃', 'PCl₃', 'PH₃'],
    description: 'Lone Pair 1 คู่ใน Tetrahedral ผลักพันธะให้แคบลง มุมพันธะลดจาก 109.5° เหลือประมาณ 107°',
    positions: [[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15]],
    lpPositions: [[-1.15,-1.15,1.15]]
  },
  AX2E2: {
    id: 'AX2E2',
    axe: 'AX₂E₂',
    name: 'Bent',
    nameThai: 'งอ',
    bp: 2, lp: 2, sn: 4,
    electronGeom: 'Tetrahedral',
    molecularGeom: 'Bent',
    bondAngle: '~104.5°',
    hybridization: 'sp³',
    examples: ['H₂O', 'H₂S', 'SCl₂'],
    description: 'Lone Pair 2 คู่ใน Tetrahedral ผลักแรงมาก มุมพันธะลดจาก 109.5° เหลือประมาณ 104.5°',
    positions: [[1.15,1.15,1.15],[-1.15,1.15,-1.15]],
    lpPositions: [[1.15,-1.15,-1.15],[-1.15,-1.15,1.15]]
  },
  AX4E: {
    id: 'AX4E',
    axe: 'AX₄E',
    name: 'Seesaw',
    nameThai: 'ไม้กระดานหก',
    bp: 4, lp: 1, sn: 5,
    electronGeom: 'Trigonal Bipyramidal',
    molecularGeom: 'Seesaw',
    bondAngle: '<90°, <120°, 180°',
    hybridization: 'sp³d',
    examples: ['SF₄', 'XeO₂F₂'],
    description: 'Lone Pair อยู่ตำแหน่ง Equatorial ในทรงพีระมิดคู่ เพราะลดแรงผลักได้มากกว่าตำแหน่ง Axial',
    positions: [[0,0,2],[0,0,-2],[1.8,0.4,0],[-1.8,0.4,0]],
    lpPositions: [[0,-2.1,0]]
  },
  AX3E2: {
    id: 'AX3E2',
    axe: 'AX₃E₂',
    name: 'T-shaped',
    nameThai: 'รูปตัว T',
    bp: 3, lp: 2, sn: 5,
    electronGeom: 'Trigonal Bipyramidal',
    molecularGeom: 'T-shaped',
    bondAngle: '~90°, 180°',
    hybridization: 'sp³d',
    examples: ['ClF₃', 'BrF₃'],
    description: 'Lone Pair 2 คู่อยู่ Equatorial ผลักพันธะ Axial และ Equatorial ที่เหลือ รูปร่างคล้ายตัว T',
    positions: [[0,0,2],[0,0,-2],[2,0,0]],
    lpPositions: [[-1,1.5,0],[-1,-1.5,0]]
  },
  AX2E3: {
    id: 'AX2E3',
    axe: 'AX₂E₃',
    name: 'Linear',
    nameThai: 'เส้นตรง',
    bp: 2, lp: 3, sn: 5,
    electronGeom: 'Trigonal Bipyramidal',
    molecularGeom: 'Linear',
    bondAngle: '180°',
    hybridization: 'sp³d',
    examples: ['XeF₂', 'I₃⁻'],
    description: 'Lone Pair 3 คู่อยู่ Equatorial ทั้งหมด พันธะอยู่ที่ตำแหน่ง Axial สองข้าง รูปร่างจึงเป็นเส้นตรง',
    positions: [[0,0,2],[0,0,-2]],
    lpPositions: [[2,0,0],[-1,1.732,0],[-1,-1.732,0]]
  },
  AX5E: {
    id: 'AX5E',
    axe: 'AX₅E',
    name: 'Square Pyramidal',
    nameThai: 'พีระมิดฐานสี่เหลี่ยม',
    bp: 5, lp: 1, sn: 6,
    electronGeom: 'Octahedral',
    molecularGeom: 'Square Pyramidal',
    bondAngle: '<90°, 180°',
    hybridization: 'sp³d²',
    examples: ['BrF₅', 'IF₅'],
    description: 'Lone Pair 1 คู่ใน Octahedral ดันพันธะทั้งห้าลง มุมพันธะเล็กกว่า 90° เล็กน้อย',
    positions: [[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2]],
    lpPositions: [[0,0,-2]]
  },
  AX4E2: {
    id: 'AX4E2',
    axe: 'AX₄E₂',
    name: 'Square Planar',
    nameThai: 'สี่เหลี่ยมแบนราบ',
    bp: 4, lp: 2, sn: 6,
    electronGeom: 'Octahedral',
    molecularGeom: 'Square Planar',
    bondAngle: '90°, 180°',
    hybridization: 'sp³d²',
    examples: ['XeF₄', 'ICl₄⁻'],
    description: 'Lone Pair 2 คู่อยู่ตรงข้ามกันใน Octahedral เพื่อลดแรงผลัก พันธะ 4 คู่อยู่ในระนาบเดียว',
    positions: [[2,0,0],[-2,0,0],[0,2,0],[0,-2,0]],
    lpPositions: [[0,0,2],[0,0,-2]]
  }
};

const SHAPE_ORDER = ['AX2','AX3','AX4','AX5','AX6','AX2E','AX3E','AX2E2','AX4E','AX3E2','AX2E3','AX5E','AX4E2'];

/* ================================================
   PAGE NAVIGATION
   ================================================ */
let currentPage = 'home';

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const pg = document.getElementById('page-' + id);
  if (pg) { pg.classList.add('active'); currentPage = id; }
  const lk = document.querySelector('[data-page="' + id + '"]');
  if (lk) lk.classList.add('active');
  // close mobile menu
  document.getElementById('navLinks').classList.remove('open');
  // page init
  if (id === 'learn') initLearn();
  if (id === 'build') initBuild();
  if (id === 'compare') initCompare();
  if (id === 'certificate') initCertificate();
  window.scrollTo(0,0);
}

// Nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ================================================
   THREE.JS UTILITY
   ================================================ */
function createRenderer(canvas, bg) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(bg || 0x0d0d2b);
  return renderer;
}

function createScene() {
  const scene = new THREE.Scene();
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
  dirLight.position.set(5, 10, 7);
  scene.add(dirLight);
  const dirLight2 = new THREE.DirectionalLight(0x8ecfff, 0.35);
  dirLight2.position.set(-5, -5, -7);
  scene.add(dirLight2);
  return scene;
}

function createCamera(aspect) {
  const cam = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
  cam.position.set(0, 0, 8);
  return cam;
}

function sphere(r, color, mat) {
  const geo = new THREE.SphereGeometry(r, 32, 32);
  const m = mat || new THREE.MeshPhongMaterial({ color, shininess: 80 });
  return new THREE.Mesh(geo, m);
}

function cylinder(from, to, color, radius) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius||0.08, radius||0.08, len, 16);
  const mat = new THREE.MeshPhongMaterial({ color: color||0xaabce8, shininess: 60 });
  const mesh = new THREE.Mesh(geo, mat);
  const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
  mesh.position.copy(mid);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
  return mesh;
}

function lonePairCloud(pos, color) {
  color = color || 0xc4b5fd;
  const geo = new THREE.SphereGeometry(0.38, 20, 20);
  const mat = new THREE.MeshPhongMaterial({
    color, transparent: true, opacity: 0.45, shininess: 30
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(pos[0]*1.35, pos[1]*1.35, pos[2]*1.35);
  mesh.scale.set(1.4, 0.9, 1.4);
  return mesh;
}

function makeLabel(text, pos, canvas3d, color) {
  // sprite label using canvas texture
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = color || '#ffffff';
  ctx.font = 'bold 28px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 32);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sp = new THREE.Sprite(mat);
  sp.position.set(pos[0]*1.6, pos[1]*1.6+0.35, pos[2]*1.6);
  sp.scale.set(0.7, 0.35, 1);
  return sp;
}

/* Build molecule group from VSEPR data */
function buildMoleculeGroup(data, showLP, showAngle) {
  const group = new THREE.Group();
  const center = new THREE.Vector3(0,0,0);

  // Central atom A
  const atomA = sphere(0.42, 0x1e40af);
  group.add(atomA);

  const labelA = makeLabel('A', [0,0.5,0]);
  group.add(labelA);

  // Bond pairs (X atoms)
  data.positions.forEach((pos, i) => {
    const v = new THREE.Vector3(pos[0], pos[1], pos[2]);
    const atomX = sphere(0.32, 0x22c55e);
    atomX.position.copy(v);
    group.add(atomX);

    const bond = cylinder(center, v, 0x93c5fd, 0.1);
    group.add(bond);

    const lbl = makeLabel('X', pos, null, '#86efac');
    group.add(lbl);

    // Angle arc for first two bonds
    if (showAngle && i === 1 && data.positions.length > 1) {
      const v0 = new THREE.Vector3(...data.positions[0]).normalize().multiplyScalar(1.2);
      const v1 = v.clone().normalize().multiplyScalar(1.2);
      const pts = [];
      for (let t=0; t<=20; t++) {
        const p = new THREE.Vector3().lerpVectors(v0, v1, t/20).normalize().multiplyScalar(1.2);
        pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
      group.add(new THREE.Line(geo, mat));
    }
  });

  // Lone pairs (E)
  if (showLP) {
    data.lpPositions.forEach((pos, i) => {
      const lp = lonePairCloud(pos);
      group.add(lp);
      const lbl = makeLabel('E', [pos[0]*1.6, pos[1]*1.6+0.35, pos[2]*1.6], null, '#c084fc');
      group.add(lbl);
    });
  }

  return group;
}

/* ================================================
   HERO CANVAS (rotating CH4)
   ================================================ */
let heroRenderer, heroScene, heroCam, heroControls, heroGroup;
let heroAnimId;

function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const w = canvas.parentElement.clientWidth || 400;
  const h = canvas.parentElement.clientHeight || 360;
  canvas.width = w; canvas.height = h;

  heroRenderer = createRenderer(canvas, 0x0a0a2e);
  heroScene = createScene();
  heroCam = createCamera(w/h);
  heroCam.position.set(0,0,7);

  heroGroup = buildMoleculeGroup(VSEPR_DATA.AX4, false, false);
  heroScene.add(heroGroup);

  heroRenderer.setSize(w, h);
  animHero();
}

function animHero() {
  heroAnimId = requestAnimationFrame(animHero);
  if (heroGroup) {
    heroGroup.rotation.y += 0.012;
    heroGroup.rotation.x += 0.004;
  }
  if (heroRenderer) heroRenderer.render(heroScene, heroCam);
}

/* ================================================
   LEARN PAGE
   ================================================ */
let learnRenderer, learnScene, learnCam, learnControls, learnGroup;
let learnAnimId;
let currentShape = 'AX2';
let showLP = true, showAngle = false, autoRotate = false;
let learnInited = false;

function initLearn() {
  if (learnInited) return;
  learnInited = true;

  // Build shape buttons
  const sel = document.getElementById('shapeSelector');
  SHAPE_ORDER.forEach(key => {
    const d = VSEPR_DATA[key];
    const btn = document.createElement('button');
    btn.className = 'shape-btn' + (key === currentShape ? ' active' : '');
    btn.textContent = d.axe + ' ' + d.name;
    btn.onclick = () => selectShape(key);
    btn.id = 'shapeBtn-' + key;
    sel.appendChild(btn);
  });

  // Init Three.js
  const canvas = document.getElementById('mainCanvas');
  learnRenderer = createRenderer(canvas);
  learnScene = createScene();

  const w = canvas.parentElement.clientWidth || 600;
  const h = canvas.parentElement.clientHeight || 400;
  learnRenderer.setSize(w, h);
  learnCam = createCamera(w/h);

  learnControls = new THREE.OrbitControls(learnCam, learnRenderer.domElement);
  learnControls.enableDamping = true;
  learnControls.dampingFactor = 0.08;

  loadShape(currentShape);
  animLearn();

  // Resize observer
  const ro = new ResizeObserver(() => {
    const c = document.getElementById('mainCanvas');
    if (!c || !learnRenderer) return;
    const w2 = c.parentElement.clientWidth;
    const h2 = c.parentElement.clientHeight;
    learnRenderer.setSize(w2, h2);
    learnCam.aspect = w2/h2;
    learnCam.updateProjectionMatrix();
  });
  ro.observe(document.getElementById('mainCanvas').parentElement);
}

function animLearn() {
  learnAnimId = requestAnimationFrame(animLearn);
  if (learnControls) learnControls.update();
  if (autoRotate && learnGroup) learnGroup.rotation.y += 0.01;
  if (learnRenderer) learnRenderer.render(learnScene, learnCam);
}

function selectShape(key) {
  currentShape = key;
  document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('shapeBtn-' + key);
  if (btn) btn.classList.add('active');
  loadShape(key);
}

function loadShape(key) {
  if (!learnScene) return;
  const data = VSEPR_DATA[key];
  if (!data) return;

  // Remove old group
  if (learnGroup) learnScene.remove(learnGroup);
  learnGroup = buildMoleculeGroup(data, showLP, showAngle);
  learnScene.add(learnGroup);

  // Update title
  document.getElementById('viewerTitle').textContent = data.axe + ' – ' + data.name + ' (' + data.nameThai + ')';

  // Update info card
  document.getElementById('infoCard').innerHTML = `
    <h3>${data.axe} – ${data.name} <small style="font-weight:400;color:var(--text-muted)">${data.nameThai}</small></h3>
    ${row('AXE Formula', `<span class="info-tag">${data.axe}</span>`)}
    ${row('Bond Pair (BP)', `<span class="info-val highlight">${data.bp}</span>`)}
    ${row('Lone Pair (LP)', `<span class="info-val highlight">${data.lp}</span>`)}
    ${row('Steric Number', `<span class="info-val">${data.sn}</span>`)}
    ${row('Electron Geometry', `<span class="info-tag">${data.electronGeom}</span>`)}
    ${row('Molecular Geometry', `<span class="info-tag" style="background:#f0fdf4;color:#065f46">${data.molecularGeom}</span>`)}
    ${row('Bond Angle', `<strong>${data.bondAngle}</strong>`)}
    ${row('Hybridization', `<strong>${data.hybridization}</strong>`)}
    ${row('ตัวอย่างโมเลกุล', `<span class="info-examples">${data.examples.map(e=>`<span class="info-tag">${e}</span>`).join('')}</span>`)}
  `;

  // Update explain
  document.getElementById('explainBox').innerHTML = `
    <h4>🧠 คำอธิบาย</h4>
    <p>${data.description}</p>
    <br>
    <p><strong>Electron Geometry</strong> คือ ${data.electronGeom} (นับ BP+LP ทั้งหมด ${data.sn} กลุ่ม)</p>
    <p><strong>Molecular Geometry</strong> คือ ${data.molecularGeom} (นับเฉพาะอะตอม ${data.bp} ตำแหน่ง)</p>
    ${data.lp > 0 ? `<p>⚠️ Lone Pair ${data.lp} คู่ผลักพันธะให้แคบลง ทำให้มุมพันธะลดจากค่าอุดมคติ</p>` : '<p>✅ ไม่มี Lone Pair รูปร่างโมเลกุลตรงกับ Electron Geometry</p>'}
  `;
}

function row(label, val) {
  return `<div class="info-row"><span class="info-label">${label}</span><span>${val}</span></div>`;
}

function resetView() {
  if (learnCam) { learnCam.position.set(0,0,8); learnCam.lookAt(0,0,0); }
  if (learnControls) learnControls.reset();
}

function toggleLonePair() {
  showLP = !showLP;
  document.getElementById('btnLP').classList.toggle('active', showLP);
  loadShape(currentShape);
}

function toggleAngle() {
  showAngle = !showAngle;
  document.getElementById('btnAngle').classList.toggle('active', showAngle);
  loadShape(currentShape);
}

function toggleAutoRotate() {
  autoRotate = !autoRotate;
  document.getElementById('btnRotate').classList.toggle('active', autoRotate);
}

function screenshotModel() {
  if (!learnRenderer) return;
  learnRenderer.render(learnScene, learnCam);
  const url = learnRenderer.domElement.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = 'vsepr-' + currentShape + '.png';
  a.click();
}

/* ================================================
   BUILD PAGE
   ================================================ */
let buildRenderer, buildScene, buildCam, buildControls, buildGroup;
let buildInited = false;
let buildAnimId;

function initBuild() {
  if (buildInited) return;
  buildInited = true;

  const canvas = document.getElementById('buildCanvas');
  buildRenderer = createRenderer(canvas);
  buildScene = createScene();
  const w = canvas.parentElement.clientWidth || 500;
  const h = canvas.parentElement.clientHeight || 400;
  buildRenderer.setSize(w, h);
  buildCam = createCamera(w/h);
  buildControls = new THREE.OrbitControls(buildCam, buildRenderer.domElement);
  buildControls.enableDamping = true;
  buildControls.dampingFactor = 0.08;

  animBuild();

  const ro = new ResizeObserver(() => {
    const c = document.getElementById('buildCanvas');
    if (!c || !buildRenderer) return;
    buildRenderer.setSize(c.parentElement.clientWidth, c.parentElement.clientHeight);
    buildCam.aspect = c.parentElement.clientWidth / c.parentElement.clientHeight;
    buildCam.updateProjectionMatrix();
  });
  ro.observe(document.getElementById('buildCanvas').parentElement);

  updateBuild();
}

function animBuild() {
  buildAnimId = requestAnimationFrame(animBuild);
  if (buildControls) buildControls.update();
  if (buildGroup) buildGroup.rotation.y += 0.007;
  if (buildRenderer) buildRenderer.render(buildScene, buildCam);
}

function updateBuild() {
  const bp = parseInt(document.getElementById('bpSlider').value);
  const lp = parseInt(document.getElementById('lpSlider').value);
  document.getElementById('bpVal').textContent = bp;
  document.getElementById('lpVal').textContent = lp;
  const sn = bp + lp;

  const res = document.getElementById('buildResult');

  if (sn > 6) {
    res.innerHTML = '<div class="build-warn">⚠️ ค่านี้เกินขอบเขต VSEPR พื้นฐานสำหรับระดับ ม.4<br>กรุณาเลือก Steric Number ไม่เกิน 6<br>(Bond Pair + Lone Pair ≤ 6)</div>';
    if (buildGroup) { buildScene.remove(buildGroup); buildGroup = null; }
    return;
  }

  // Find matching VSEPR
  const match = findVSEPR(bp, lp);
  if (!match) {
    res.innerHTML = '<div class="build-warn">⚠️ ไม่พบรูปแบบ VSEPR สำหรับค่านี้</div>';
    return;
  }
  const d = VSEPR_DATA[match];

  res.innerHTML = `
    <h4>🔬 ผลการสร้างโมเลกุล</h4>
    ${row('AXE Formula', `<span class="info-tag">${d.axe}</span>`)}
    ${row('Steric Number', `<strong>${sn}</strong>`)}
    ${row('Electron Geometry', `<span class="info-tag">${d.electronGeom}</span>`)}
    ${row('Molecular Geometry', `<span class="info-tag" style="background:#f0fdf4;color:#065f46">${d.molecularGeom} (${d.nameThai})</span>`)}
    ${row('Bond Angle', `<strong>${d.bondAngle}</strong>`)}
    ${row('Hybridization', `<strong>${d.hybridization}</strong>`)}
    ${row('ตัวอย่าง', d.examples.map(e=>`<span class="info-tag">${e}</span>`).join(''))}
    <br><p style="font-size:0.82rem;color:var(--text-muted);line-height:1.6">${d.description}</p>
  `;

  if (buildGroup) buildScene.remove(buildGroup);
  buildGroup = buildMoleculeGroup(d, true, false);
  buildScene.add(buildGroup);
}

function findVSEPR(bp, lp) {
  for (const key of SHAPE_ORDER) {
    const d = VSEPR_DATA[key];
    if (d.bp === bp && d.lp === lp) return key;
  }
  return null;
}

/* ================================================
   COMPARE PAGE
   ================================================ */
let cmpRenderer1, cmpRenderer2, cmpScene1, cmpScene2, cmpCam1, cmpCam2;
let cmpCtrl1, cmpCtrl2, cmpGroup1, cmpGroup2;
let cmpInited = false;
let cmpAnimId;

const INSIGHTS = {
  'AX4|AX3E': 'CH₄ ไม่มี Lone Pair มุมพันธะ 109.5° แต่ NH₃ มี Lone Pair 1 คู่ ทำให้มุมลดเหลือ ~107° เพราะ LP ผลักแรงกว่า BP',
  'AX3E|AX2E2': 'NH₃ มี LP 1 คู่ มุมพันธะ ~107° แต่ H₂O มี LP 2 คู่ แรงผลักมากขึ้น มุมพันธะลดเหลือ ~104.5°',
  'AX3|AX2E': 'BF₃ ไม่มี LP มุม 120° สมบูรณ์ SO₂ มี LP 1 คู่ ดันพันธะให้แคบลงเหลือ ~118°',
  'AX5|AX4E': 'PCl₅ ไม่มี LP เป็น Trigonal Bipyramidal สมบูรณ์ SF₄ มี LP 1 คู่ที่ Equatorial ได้รูปร่าง Seesaw',
  'AX6|AX4E2': 'SF₆ ไม่มี LP เป็น Octahedral สมบูรณ์ XeF₄ มี LP 2 คู่ตรงข้ามกันได้รูปร่าง Square Planar'
};

function initCompare() {
  if (cmpInited) return;
  cmpInited = true;

  const sel1 = document.getElementById('cmp1');
  const sel2 = document.getElementById('cmp2');
  SHAPE_ORDER.forEach(key => {
    const d = VSEPR_DATA[key];
    [sel1, sel2].forEach(sel => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = d.axe + ' ' + d.name;
      sel.appendChild(opt);
    });
  });
  sel1.value = 'AX4'; sel2.value = 'AX3E';

  // Init renderers
  function initCmpRenderer(canvasId, bg) {
    const canvas = document.getElementById(canvasId);
    const ren = createRenderer(canvas, bg||0x0a0a22);
    const sc = createScene();
    const cam = createCamera(1);
    cam.position.set(0,0,7);
    ren.setSize(canvas.parentElement.clientWidth||300, canvas.parentElement.clientHeight||200);
    cam.aspect = (canvas.parentElement.clientWidth||300)/(canvas.parentElement.clientHeight||200);
    cam.updateProjectionMatrix();
    const ctrl = new THREE.OrbitControls(cam, ren.domElement);
    ctrl.enableDamping = true; ctrl.dampingFactor = 0.08;
    return {ren, sc, cam, ctrl};
  }

  const c1 = initCmpRenderer('compareCanvas1');
  const c2 = initCmpRenderer('compareCanvas2');
  cmpRenderer1=c1.ren; cmpScene1=c1.sc; cmpCam1=c1.cam; cmpCtrl1=c1.ctrl;
  cmpRenderer2=c2.ren; cmpScene2=c2.sc; cmpCam2=c2.cam; cmpCtrl2=c2.ctrl;

  animCompare();

  const ro = new ResizeObserver(updateCompareSize);
  ro.observe(document.querySelector('.compare-3d-pair'));

  updateCompare();
}

function updateCompareSize() {
  [
    {r:cmpRenderer1, cam:cmpCam1, cid:'compareCanvas1'},
    {r:cmpRenderer2, cam:cmpCam2, cid:'compareCanvas2'}
  ].forEach(({r,cam,cid}) => {
    if (!r) return;
    const c = document.getElementById(cid);
    if (!c) return;
    const w = c.parentElement.clientWidth||300;
    const h = c.parentElement.clientHeight||200;
    r.setSize(w, h);
    cam.aspect = w/h;
    cam.updateProjectionMatrix();
  });
}

function animCompare() {
  cmpAnimId = requestAnimationFrame(animCompare);
  if (cmpCtrl1) cmpCtrl1.update();
  if (cmpCtrl2) cmpCtrl2.update();
  if (cmpGroup1) cmpGroup1.rotation.y += 0.008;
  if (cmpGroup2) cmpGroup2.rotation.y += 0.008;
  if (cmpRenderer1) cmpRenderer1.render(cmpScene1, cmpCam1);
  if (cmpRenderer2) cmpRenderer2.render(cmpScene2, cmpCam2);
}

function updateCompare() {
  if (!cmpScene1) return;
  const k1 = document.getElementById('cmp1').value;
  const k2 = document.getElementById('cmp2').value;
  const d1 = VSEPR_DATA[k1], d2 = VSEPR_DATA[k2];

  if (cmpGroup1) cmpScene1.remove(cmpGroup1);
  if (cmpGroup2) cmpScene2.remove(cmpGroup2);
  cmpGroup1 = buildMoleculeGroup(d1, true, false);
  cmpGroup2 = buildMoleculeGroup(d2, true, false);
  cmpScene1.add(cmpGroup1);
  cmpScene2.add(cmpGroup2);

  document.getElementById('cmpLabel1').textContent = d1.axe + ' ' + d1.name;
  document.getElementById('cmpLabel2').textContent = d2.axe + ' ' + d2.name;
  document.getElementById('cmpTh1').textContent = d1.axe;
  document.getElementById('cmpTh2').textContent = d2.axe;

  const fields = [
    ['ชื่อรูปร่าง','molecularGeom'],['ชื่อไทย','nameThai'],['Bond Pair','bp'],['Lone Pair','lp'],
    ['Steric Number','sn'],['Electron Geometry','electronGeom'],['Bond Angle','bondAngle'],
    ['Hybridization','hybridization'],['ตัวอย่าง', 'examples']
  ];
  document.getElementById('compareTbody').innerHTML = fields.map(([lbl, key]) => {
    const v1 = Array.isArray(d1[key]) ? d1[key].join(', ') : d1[key];
    const v2 = Array.isArray(d2[key]) ? d2[key].join(', ') : d2[key];
    const diff = v1 !== v2 ? 'style="color:var(--danger);font-weight:700"' : '';
    return `<tr><td>${lbl}</td><td>${v1}</td><td ${diff}>${v2}</td></tr>`;
  }).join('');

  const insightKey = k1+'|'+k2;
  const insightKey2 = k2+'|'+k1;
  const insight = INSIGHTS[insightKey] || INSIGHTS[insightKey2] ||
    `${d1.axe} มี BP=${d1.bp} LP=${d1.lp} รูปร่างคือ ${d1.molecularGeom} | ${d2.axe} มี BP=${d2.bp} LP=${d2.lp} รูปร่างคือ ${d2.molecularGeom}`;
  document.getElementById('compareInsight').innerHTML = `<h4>🔍 คำอธิบายเชิงแนวคิด</h4><p>${insight}</p>`;

  updateCompareSize();
}

function setPreset(k1, k2) {
  document.getElementById('cmp1').value = k1;
  document.getElementById('cmp2').value = k2;
  updateCompare();
}

/* ================================================
   QUIZ SYSTEM
   ================================================ */
const QUESTIONS = [
  {q:'AX₄ มีรูปร่างโมเลกุลแบบใด?', opts:['Tetrahedral','Linear','Trigonal Planar','Bent'], ans:0, explain:'AX₄ มี BP=4 LP=0 SN=4 รูปร่างเป็น Tetrahedral มุมพันธะ 109.5°'},
  {q:'NH₃ มี AXE Formula แบบใด?', opts:['AX₃E','AX₃','AX₂E','AX₄E'], ans:0, explain:'NH₃ มี N เป็นอะตอมกลาง BP=3, LP=1 จึงเป็น AX₃E'},
  {q:'H₂O มีมุมพันธะประมาณเท่าใด?', opts:['104.5°','109.5°','120°','107°'], ans:0, explain:'H₂O (AX₂E₂) มี LP 2 คู่ ผลักแรงมาก มุมพันธะลดเหลือ ~104.5°'},
  {q:'AX₄E₂ มีรูปร่างโมเลกุลแบบใด?', opts:['Square Planar','Octahedral','Seesaw','T-shaped'], ans:0, explain:'AX₄E₂ มี LP 2 คู่ตรงข้ามใน Octahedral ได้รูปร่าง Square Planar'},
  {q:'PCl₅ มี Electron Geometry แบบใด?', opts:['Trigonal Bipyramidal','Octahedral','Tetrahedral','Trigonal Planar'], ans:0, explain:'PCl₅ (AX₅) SN=5 Electron Geometry = Trigonal Bipyramidal'},
  {q:'Lone Pair ส่งผลต่อมุมพันธะอย่างไร?', opts:['ทำให้มุมพันธะเล็กลง','ทำให้มุมพันธะใหญ่ขึ้น','ไม่มีผล','ทำให้โมเลกุลเป็นเส้นตรง'], ans:0, explain:'LP มีแรงผลักมากกว่า BP จึงดันพันธะให้แคบลง'},
  {q:'XeF₂ มีรูปร่างโมเลกุลแบบใด?', opts:['Linear','Bent','T-shaped','Trigonal Planar'], ans:0, explain:'XeF₂ (AX₂E₃) LP 3 คู่อยู่ Equatorial พันธะ Axial สองข้าง รูปร่าง Linear'},
  {q:'SF₄ มีรูปร่างโมเลกุลแบบใด?', opts:['Seesaw','Square Planar','Tetrahedral','T-shaped'], ans:0, explain:'SF₄ (AX₄E) LP 1 คู่ที่ Equatorial ใน TBP ได้รูปร่าง Seesaw'},
  {q:'BrF₅ มีรูปร่างโมเลกุลแบบใด?', opts:['Square Pyramidal','Octahedral','Trigonal Bipyramidal','Square Planar'], ans:0, explain:'BrF₅ (AX₅E) LP 1 คู่ใน Octahedral ได้รูปร่าง Square Pyramidal'},
  {q:'BF₃ มี Hybridization แบบใด?', opts:['sp²','sp³','sp','sp³d'], ans:0, explain:'BF₃ (AX₃) SN=3 → Hybridization = sp²'},
  {q:'CO₂ มี AXE Formula แบบใด?', opts:['AX₂','AX₂E','AX₂E₂','AX₃'], ans:0, explain:'CO₂ มี C เป็นอะตอมกลาง BP=2 LP=0 เป็น AX₂ รูปร่าง Linear'},
  {q:'CH₄ มี Hybridization แบบใด?', opts:['sp³','sp²','sp','sp³d'], ans:0, explain:'CH₄ (AX₄) SN=4 → Hybridization = sp³'},
  {q:'AX₃E มีรูปร่างโมเลกุลแบบใด?', opts:['Trigonal Pyramidal','Tetrahedral','Trigonal Planar','Bent'], ans:0, explain:'AX₃E มี LP 1 คู่ใน Tetrahedral ได้รูปร่าง Trigonal Pyramidal'},
  {q:'SF₆ มี Electron Geometry แบบใด?', opts:['Octahedral','Trigonal Bipyramidal','Tetrahedral','Square Planar'], ans:0, explain:'SF₆ (AX₆) SN=6 Electron Geometry = Octahedral'},
  {q:'AX₂E₂ มี Electron Geometry แบบใด?', opts:['Tetrahedral','Trigonal Planar','Trigonal Bipyramidal','Linear'], ans:0, explain:'AX₂E₂ มี SN=4 Electron Geometry = Tetrahedral (นับ BP+LP=4)'},
  {q:'XeF₄ มีรูปร่างโมเลกุลแบบใด?', opts:['Square Planar','Octahedral','Square Pyramidal','Tetrahedral'], ans:0, explain:'XeF₄ (AX₄E₂) LP 2 คู่ตรงข้ามใน Octahedral ได้ Square Planar'},
  {q:'ClF₃ มีรูปร่างโมเลกุลแบบใด?', opts:['T-shaped','Trigonal Planar','Trigonal Pyramidal','Bent'], ans:0, explain:'ClF₃ (AX₃E₂) LP 2 คู่ที่ Equatorial ใน TBP ได้รูปร่าง T-shaped'},
  {q:'AX₅ มี Hybridization แบบใด?', opts:['sp³d','sp³d²','sp³','sp²'], ans:0, explain:'AX₅ มี SN=5 → Hybridization = sp³d'},
  {q:'SO₂ มี AXE Formula แบบใด?', opts:['AX₂E','AX₂E₂','AX₃','AX₂'], ans:0, explain:'SO₂ มี LP 1 คู่บน S (ไม่นับพันธะคู่) BP=2 LP=1 เป็น AX₂E'},
  {q:'NH₃ มีมุมพันธะประมาณเท่าใด?', opts:['107°','109.5°','120°','104.5°'], ans:0, explain:'NH₃ (AX₃E) มี LP 1 คู่ ลดมุมจาก 109.5° เหลือ ~107°'},
  {q:'BeCl₂ มีรูปร่างโมเลกุลแบบใด?', opts:['Linear','Bent','Trigonal Planar','Tetrahedral'], ans:0, explain:'BeCl₂ (AX₂) BP=2 LP=0 SN=2 รูปร่าง Linear มุม 180°'},
  {q:'AX₆ มี Hybridization แบบใด?', opts:['sp³d²','sp³d','sp³','sp²'], ans:0, explain:'AX₆ มี SN=6 → Hybridization = sp³d²'},
  {q:'PCl₃ มี AXE Formula แบบใด?', opts:['AX₃E','AX₃','AX₄E','AX₂E'], ans:0, explain:'PCl₃ มี P เป็นอะตอมกลาง BP=3 LP=1 เป็น AX₃E (Trigonal Pyramidal)'},
  {q:'ลำดับแรงผลักใดถูกต้อง?', opts:['LP-LP > LP-BP > BP-BP','BP-BP > LP-LP > LP-BP','LP-BP > BP-BP > LP-LP','BP-BP > LP-BP > LP-LP'], ans:0, explain:'LP มีพื้นที่มากกว่า แรงผลัก LP-LP > LP-BP > BP-BP'},
  {q:'AX₂E มีมุมพันธะเท่าใด?', opts:['~118°','120°','109.5°','104.5°'], ans:0, explain:'AX₂E (Bent) มี LP 1 คู่ใน Trigonal Planar ลดมุมจาก 120° เหลือ ~118°'},
  {q:'ใน Trigonal Bipyramidal Lone Pair ควรอยู่ตำแหน่งใด?', opts:['Equatorial','Axial','ตรงกลาง','สลับกัน'], ans:0, explain:'LP ที่ Equatorial มีมุม 120° กับพันธะมากกว่า Axial (90°) ลดแรงผลักได้ดีกว่า'},
  {q:'AX₄E มีชื่อว่าอะไร?', opts:['Seesaw','Square Planar','Trigonal Pyramidal','T-shaped'], ans:0, explain:'AX₄E (SF₄) มีรูปร่างเหมือนไม้กระดานหก = Seesaw'},
  {q:'Steric Number ของ AX₃E₂ คือเท่าใด?', opts:['5','3','4','6'], ans:0, explain:'AX₃E₂: BP=3 + LP=2 = SN 5 Electron Geometry = Trigonal Bipyramidal'},
  {q:'BF₃ มีมุมพันธะเท่าใด?', opts:['120°','109.5°','107°','90°'], ans:0, explain:'BF₃ (AX₃) ไม่มี LP มุมพันธะ 120° สมบูรณ์'},
  {q:'โมเลกุลใดมีรูปร่างแบบ Square Pyramidal?', opts:['BrF₅','XeF₄','SF₄','ClF₃'], ans:0, explain:'BrF₅ (AX₅E) LP 1 คู่ใน Octahedral → Square Pyramidal'}
];

// Shuffle helper
function shuffle(arr) {
  const a = [...arr];
  for (let i=a.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

let quizState = {
  questions: [],
  current: 0,
  lives: 3,
  score: 0,
  hints: 3,
  studentName: '',
  answered: false,
  finished: false,
  correct: 0
};

function startQuiz() {
  const name = document.getElementById('studentName').value.trim();
  if (!name) { alert('กรุณากรอกชื่อผู้เรียนก่อน'); return; }
  quizState.studentName = name;
  quizState.questions = shuffle(QUESTIONS);
  quizState.current = 0;
  quizState.lives = 3;
  quizState.score = 0;
  quizState.hints = 3;
  quizState.correct = 0;
  quizState.finished = false;

  document.getElementById('quizStart').classList.add('hidden');
  document.getElementById('quizOver').classList.add('hidden');
  document.getElementById('quizGame').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const qs = quizState.questions;
  const i = quizState.current;
  if (i >= qs.length) { showQuizComplete(); return; }
  const q = qs[i];
  quizState.answered = false;

  // HUD
  document.getElementById('hudLives').textContent = '❤️'.repeat(quizState.lives) + '🖤'.repeat(3-quizState.lives);
  const pct = (i/qs.length)*100;
  document.getElementById('progressBar').style.width = pct+'%';
  document.getElementById('hudQ').textContent = `ข้อ ${i+1}/${qs.length}`;
  document.getElementById('hudScore').textContent = quizState.score;

  // Level badge
  const level = i < 10 ? '⭐ Beginner' : i < 20 ? '⭐⭐ Intermediate' : '⭐⭐⭐ Advanced';
  document.getElementById('levelBadge').textContent = level;
  document.getElementById('qNum').textContent = `ข้อที่ ${i+1}`;
  document.getElementById('questionText').textContent = q.q;

  // Options
  const optGrid = document.getElementById('optionsGrid');
  optGrid.innerHTML = '';
  q.opts.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => answerQuestion(idx);
    optGrid.appendChild(btn);
  });

  document.getElementById('quizFeedback').classList.add('hidden');
  document.getElementById('btnNext').classList.add('hidden');
  document.getElementById('btnHint').textContent = `💡 ใบ้ (เหลือ ${quizState.hints} ครั้ง)`;
  document.getElementById('btnHint').disabled = quizState.hints <= 0;
}

function answerQuestion(idx) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = quizState.questions[quizState.current];
  const correct = idx === q.ans;

  const btns = document.querySelectorAll('.option-btn');
  btns.forEach((b,i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('correct');
    if (i === idx && !correct) b.classList.add('wrong');
  });

  const fb = document.getElementById('quizFeedback');
  fb.classList.remove('hidden');
  if (correct) {
    quizState.score += 10;
    quizState.correct++;
    fb.className = 'quiz-feedback correct-fb';
    fb.innerHTML = '✅ ถูกต้อง! +10 คะแนน<br><small>' + q.explain + '</small>';
  } else {
    quizState.lives--;
    fb.className = 'quiz-feedback wrong-fb';
    fb.innerHTML = '❌ ไม่ถูกต้อง คำตอบที่ถูกคือ: <strong>' + q.opts[q.ans] + '</strong><br><small>' + q.explain + '</small>';
    document.getElementById('hudLives').textContent = '❤️'.repeat(quizState.lives) + '🖤'.repeat(3-quizState.lives);
  }

  document.getElementById('hudScore').textContent = quizState.score;

  if (quizState.lives <= 0) {
    setTimeout(showGameOver, 1200);
  } else {
    document.getElementById('btnNext').classList.remove('hidden');
  }
}

function nextQuestion() {
  quizState.current++;
  if (quizState.current >= quizState.questions.length) { showQuizComplete(); return; }
  renderQuestion();
}

function useHint() {
  if (quizState.hints <= 0 || quizState.answered) return;
  quizState.hints--;
  const q = quizState.questions[quizState.current];
  const btns = document.querySelectorAll('.option-btn');
  // eliminate one wrong answer
  const wrongs = [];
  btns.forEach((b,i) => { if (i !== q.ans && !b.disabled && !b.classList.contains('wrong')) wrongs.push(i); });
  if (wrongs.length > 0) {
    const pick = wrongs[Math.floor(Math.random()*wrongs.length)];
    btns[pick].disabled = true;
    btns[pick].style.opacity = '0.3';
  }
  document.getElementById('btnHint').textContent = `💡 ใบ้ (เหลือ ${quizState.hints} ครั้ง)`;
  if (quizState.hints <= 0) document.getElementById('btnHint').disabled = true;
}

function showGameOver() {
  document.getElementById('quizGame').classList.add('hidden');
  document.getElementById('quizOver').classList.remove('hidden');
  document.getElementById('quizOverMsg').textContent =
    `คุณตอบถูก ${quizState.correct} ข้อ จาก ${quizState.current+1} ข้อ | คะแนน: ${quizState.score}`;
}

function showQuizComplete() {
  quizState.finished = true;
  // Save result for certificate
  window._quizResult = {
    name: quizState.studentName,
    score: quizState.score,
    correct: quizState.correct,
    total: quizState.questions.length,
    date: new Date().toLocaleDateString('th-TH', {year:'numeric',month:'long',day:'numeric'})
  };
  showPage('certificate');
}

function resetQuiz() {
  document.getElementById('quizOver').classList.add('hidden');
  document.getElementById('quizStart').classList.remove('hidden');
  document.getElementById('quizGame').classList.add('hidden');
}

function retakeQuiz() {
  showPage('quiz');
  resetQuiz();
}

/* ================================================
   CERTIFICATE
   ================================================ */
function initCertificate() {
  const r = window._quizResult;
  if (!r) {
    document.getElementById('certNoData').classList.remove('hidden');
    document.getElementById('certWrap').classList.add('hidden');
    return;
  }
  document.getElementById('certNoData').classList.add('hidden');
  document.getElementById('certWrap').classList.remove('hidden');

  const pct = Math.round((r.correct / r.total) * 100);
  let badge, badgeIcon;
  if (pct >= 90) { badge = 'VSEPR Master'; badgeIcon = '🏆'; }
  else if (pct >= 70) { badge = 'Molecular Explorer'; badgeIcon = '🥇'; }
  else if (pct >= 50) { badge = 'Chemistry Learner'; badgeIcon = '🥈'; }
  else { badge = 'Keep Practicing'; badgeIcon = '🥉'; }

  document.getElementById('certName').textContent = r.name;
  document.getElementById('certScore').textContent = r.score + ' คะแนน';
  document.getElementById('certCorrect').textContent = r.correct + '/' + r.total + ' ข้อ';
  document.getElementById('certBadgeIcon').textContent = badgeIcon;
  document.getElementById('certBadgeLbl').textContent = badge;
  document.getElementById('certDate').textContent = 'วันที่ ' + r.date;
}

function printCert() {
  window.print();
}

/* ================================================
   INIT ON LOAD
   ================================================ */
window.addEventListener('DOMContentLoaded', () => {
  // Hero canvas
  initHeroCanvas();

  // Populate compare dropdowns lazily (they init when page shown)
  // Show home page
  showPage('home');
});

// Handle resize for hero canvas
window.addEventListener('resize', () => {
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && heroRenderer) {
    const w = heroCanvas.parentElement.clientWidth;
    const h = heroCanvas.parentElement.clientHeight;
    heroRenderer.setSize(w, h);
    heroCam.aspect = w/h;
    heroCam.updateProjectionMatrix();
  }
});
