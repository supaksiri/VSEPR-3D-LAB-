'use strict';

/* ================================================
   VSEPR DATA DATABASE
   ================================================ */
const VSEPR_DATA = {
  AX2: {
    id:'AX2', axe:'AX₂', name:'Linear', nameThai:'เส้นตรง',
    bp:2, lp:0, sn:2, electronGeom:'Linear', molecularGeom:'Linear',
    bondAngle:'180°', hybridization:'sp', examples:['CO₂','BeCl₂','CS₂'],
    polar:false, polarReason:'สมมาตรสมบูรณ์ Dipole ชนกันหักล้าง ไม่มีขั้ว',
    description:'ไม่มี Lone Pair อิเล็กตรอนจัดตัวตรงข้ามกันสนิท มุมพันธะ 180° เป็นเส้นตรงสมบูรณ์',
    positions:[[-2,0,0],[2,0,0]], lpPositions:[]
  },
  AX3: {
    id:'AX3', axe:'AX₃', name:'Trigonal Planar', nameThai:'สามเหลี่ยมแบนราบ',
    bp:3, lp:0, sn:3, electronGeom:'Trigonal Planar', molecularGeom:'Trigonal Planar',
    bondAngle:'120°', hybridization:'sp²', examples:['BF₃','SO₃','NO₃⁻'],
    polar:false, polarReason:'Dipole สามทิศหักล้างในระนาบ โมเลกุลสมมาตร ไม่มีขั้ว',
    description:'ไม่มี Lone Pair อิเล็กตรอน 3 คู่จัดตัวในระนาบเดียว มุมพันธะ 120° สมบูรณ์',
    positions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0]], lpPositions:[]
  },
  AX4: {
    id:'AX4', axe:'AX₄', name:'Tetrahedral', nameThai:'ทรงสี่หน้า',
    bp:4, lp:0, sn:4, electronGeom:'Tetrahedral', molecularGeom:'Tetrahedral',
    bondAngle:'109.5°', hybridization:'sp³', examples:['CH₄','CCl₄','SiF₄'],
    polar:false, polarReason:'Dipole 4 ทิศในทรงสี่หน้าสมมาตร หักล้างสมบูรณ์ ไม่มีขั้ว',
    description:'ไม่มี Lone Pair อิเล็กตรอน 4 คู่จัดตัวเป็นทรงสี่หน้า มุมพันธะ 109.5°',
    positions:[[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15],[-1.15,-1.15,1.15]], lpPositions:[]
  },
  AX5: {
    id:'AX5', axe:'AX₅', name:'Trigonal Bipyramidal', nameThai:'พีระมิดคู่ฐานสามเหลี่ยม',
    bp:5, lp:0, sn:5, electronGeom:'Trigonal Bipyramidal', molecularGeom:'Trigonal Bipyramidal',
    bondAngle:'90°, 120°, 180°', hybridization:'sp³d', examples:['PCl₅','AsF₅'],
    polar:false, polarReason:'Dipole หักล้างสมบูรณ์ในทุกทิศทาง ไม่มีขั้ว',
    description:'อิเล็กตรอน 5 คู่ มี 3 ตำแหน่ง Equatorial และ 2 ตำแหน่ง Axial มุมพันธะต่างกัน',
    positions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0],[0,0,2],[0,0,-2]], lpPositions:[]
  },
  AX6: {
    id:'AX6', axe:'AX₆', name:'Octahedral', nameThai:'ทรงแปดหน้า',
    bp:6, lp:0, sn:6, electronGeom:'Octahedral', molecularGeom:'Octahedral',
    bondAngle:'90°, 180°', hybridization:'sp³d²', examples:['SF₆','PF₆⁻'],
    polar:false, polarReason:'Dipole 6 ทิศในทรงแปดหน้าสมมาตร หักล้างสมบูรณ์ ไม่มีขั้ว',
    description:'อิเล็กตรอน 6 คู่จัดตัวบนแกน ±X, ±Y, ±Z มีความสมมาตรสูงมาก',
    positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]], lpPositions:[]
  },
  AX2E: {
    id:'AX2E', axe:'AX₂E', name:'Bent', nameThai:'งอ',
    bp:2, lp:1, sn:3, electronGeom:'Trigonal Planar', molecularGeom:'Bent',
    bondAngle:'~118°', hybridization:'sp²', examples:['SO₂','O₃'],
    polar:true, polarReason:'Lone Pair ผลักพันธะให้เบี้ยว Dipole ไม่หักล้างกัน โมเลกุลมีขั้ว',
    description:'Lone Pair 1 คู่ใน Trigonal Planar ผลักพันธะออก มุมพันธะลดจาก 120° เหลือ ~118°',
    positions:[[1.9,0.4,0],[-1.9,0.4,0]], lpPositions:[[0,2,0]]
  },
  AX3E: {
    id:'AX3E', axe:'AX₃E', name:'Trigonal Pyramidal', nameThai:'พีระมิดฐานสามเหลี่ยม',
    bp:3, lp:1, sn:4, electronGeom:'Tetrahedral', molecularGeom:'Trigonal Pyramidal',
    bondAngle:'~107°', hybridization:'sp³', examples:['NH₃','PCl₃','PH₃'],
    polar:true, polarReason:'Lone Pair ทำให้ Dipole ไม่สมดุล โมเลกุลมีขั้วชัดเจน (NH₃ มีขั้วสูง)',
    description:'Lone Pair 1 คู่ใน Tetrahedral ผลักพันธะให้แคบลง มุมพันธะลดจาก 109.5° เหลือ ~107°',
    positions:[[1.15,1.15,1.15],[1.15,-1.15,-1.15],[-1.15,1.15,-1.15]], lpPositions:[[-1.15,-1.15,1.15]]
  },
  AX2E2: {
    id:'AX2E2', axe:'AX₂E₂', name:'Bent', nameThai:'งอ',
    bp:2, lp:2, sn:4, electronGeom:'Tetrahedral', molecularGeom:'Bent',
    bondAngle:'~104.5°', hybridization:'sp³', examples:['H₂O','H₂S','SCl₂'],
    polar:true, polarReason:'LP 2 คู่ผลักแรงมาก มุมน้อย Dipole ชี้แรง โมเลกุลมีขั้วมาก (น้ำ)',
    description:'Lone Pair 2 คู่ใน Tetrahedral ผลักแรงมาก มุมพันธะลดจาก 109.5° เหลือ ~104.5°',
    positions:[[1.15,1.15,1.15],[-1.15,1.15,-1.15]], lpPositions:[[1.15,-1.15,-1.15],[-1.15,-1.15,1.15]]
  },
  AX4E: {
    id:'AX4E', axe:'AX₄E', name:'Seesaw', nameThai:'ไม้กระดานหก',
    bp:4, lp:1, sn:5, electronGeom:'Trigonal Bipyramidal', molecularGeom:'Seesaw',
    bondAngle:'<90°, <120°, 180°', hybridization:'sp³d', examples:['SF₄','XeO₂F₂'],
    polar:true, polarReason:'รูปร่างไม่สมมาตร LP ทำให้ Dipole ไม่หักล้าง โมเลกุลมีขั้ว',
    description:'Lone Pair อยู่ตำแหน่ง Equatorial ในทรงพีระมิดคู่ เพราะลดแรงผลักได้มากกว่า Axial',
    positions:[[0,0,2],[0,0,-2],[1.8,0.4,0],[-1.8,0.4,0]], lpPositions:[[0,-2.1,0]]
  },
  AX3E2: {
    id:'AX3E2', axe:'AX₃E₂', name:'T-shaped', nameThai:'รูปตัว T',
    bp:3, lp:2, sn:5, electronGeom:'Trigonal Bipyramidal', molecularGeom:'T-shaped',
    bondAngle:'~90°, 180°', hybridization:'sp³d', examples:['ClF₃','BrF₃'],
    polar:true, polarReason:'รูปตัว T ไม่สมมาตร Dipole ไม่หักล้าง โมเลกุลมีขั้ว',
    description:'Lone Pair 2 คู่อยู่ Equatorial ผลักพันธะที่เหลือ รูปร่างคล้ายตัว T',
    positions:[[0,0,2],[0,0,-2],[2,0,0]], lpPositions:[[-1,1.5,0],[-1,-1.5,0]]
  },
  AX2E3: {
    id:'AX2E3', axe:'AX₂E₃', name:'Linear', nameThai:'เส้นตรง',
    bp:2, lp:3, sn:5, electronGeom:'Trigonal Bipyramidal', molecularGeom:'Linear',
    bondAngle:'180°', hybridization:'sp³d', examples:['XeF₂','I₃⁻'],
    polar:false, polarReason:'พันธะ 2 ข้างเท่ากัน Dipole หักล้างสมบูรณ์ ไม่มีขั้ว',
    description:'Lone Pair 3 คู่อยู่ Equatorial ทั้งหมด พันธะอยู่ที่ตำแหน่ง Axial สองข้าง',
    positions:[[0,0,2],[0,0,-2]], lpPositions:[[2,0,0],[-1,1.732,0],[-1,-1.732,0]]
  },
  AX5E: {
    id:'AX5E', axe:'AX₅E', name:'Square Pyramidal', nameThai:'พีระมิดฐานสี่เหลี่ยม',
    bp:5, lp:1, sn:6, electronGeom:'Octahedral', molecularGeom:'Square Pyramidal',
    bondAngle:'<90°, ~180°', hybridization:'sp³d²', examples:['BrF₅','IF₅'],
    polar:true, polarReason:'LP ดันพันธะทั้ง 5 ลง Dipole รวมชี้ลง โมเลกุลมีขั้ว',
    description:'Lone Pair 1 คู่ใน Octahedral ดันพันธะทั้งห้าลง มุมพันธะเล็กกว่า 90° เล็กน้อย',
    positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2]], lpPositions:[[0,0,-2]]
  },
  AX4E2: {
    id:'AX4E2', axe:'AX₄E₂', name:'Square Planar', nameThai:'สี่เหลี่ยมแบนราบ',
    bp:4, lp:2, sn:6, electronGeom:'Octahedral', molecularGeom:'Square Planar',
    bondAngle:'90°, 180°', hybridization:'sp³d²', examples:['XeF₄','ICl₄⁻'],
    polar:false, polarReason:'LP 2 คู่ตรงข้ามกัน Dipole LP หักล้าง พันธะ 4 ทิศหักล้าง ไม่มีขั้ว',
    description:'Lone Pair 2 คู่อยู่ตรงข้ามกันใน Octahedral เพื่อลดแรงผลัก พันธะ 4 คู่อยู่ในระนาบ',
    positions:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0]], lpPositions:[[0,0,2],[0,0,-2]]
  }
};

const SHAPE_ORDER = ['AX2','AX3','AX4','AX5','AX6','AX2E','AX3E','AX2E2','AX4E','AX3E2','AX2E3','AX5E','AX4E2'];

/* ================================================
   PROGRESS TRACKING
   ================================================ */
let visitedShapes = new Set();

function markVisited(key) {
  visitedShapes.add(key);
  updateHomeProgress();
  updateProgressTracker();
}

function updateHomeProgress() {
  const n = visitedShapes.size;
  const total = SHAPE_ORDER.length;
  const el = document.getElementById('homeProgressFill');
  const txt = document.getElementById('homeProgressTxt');
  if (el) el.style.width = (n/total*100) + '%';
  if (txt) txt.textContent = n + '/' + total;
}

function updateProgressTracker() {
  const pt = document.getElementById('progressTracker');
  if (!pt) return;
  pt.innerHTML = SHAPE_ORDER.map(key => {
    const d = VSEPR_DATA[key];
    const done = visitedShapes.has(key);
    return `<div class="pt-item ${done?'visited':''}" onclick="showPage('learn');selectShape('${key}')">
      <div class="pt-check">${done?'✓':''}</div>
      <div class="pt-info"><div class="pt-axe">${d.axe}</div><div class="pt-name">${d.name}</div></div>
    </div>`;
  }).join('');
}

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
  document.getElementById('navLinks').classList.remove('open');
  if (id === 'learn') initLearn();
  if (id === 'build') initBuild();
  if (id === 'compare') initCompare();
  if (id === 'flashcard') initFlashcard();
  if (id === 'puzzle') initPuzzle();
  if (id === 'certificate') initCertificate();
  if (id === 'home') { updateHomeProgress(); updateProgressTracker(); }
  window.scrollTo(0,0);
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => { e.preventDefault(); showPage(link.dataset.page); });
});
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ================================================
   THREE.JS UTILS
   ================================================ */
function createRenderer(canvas, bg) {
  const r = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false});
  r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  r.setClearColor(bg || 0x0d0d2b);
  return r;
}
function createScene() {
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const d1 = new THREE.DirectionalLight(0xffffff, 0.85); d1.position.set(5,10,7); scene.add(d1);
  const d2 = new THREE.DirectionalLight(0x8ecfff, 0.35); d2.position.set(-5,-5,-7); scene.add(d2);
  return scene;
}
function createCamera(aspect) {
  const cam = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
  cam.position.set(0,0,8);
  return cam;
}
function sphere(r, color) {
  return new THREE.Mesh(new THREE.SphereGeometry(r,32,32), new THREE.MeshPhongMaterial({color,shininess:80}));
}
function cylinder(from, to, color, radius) {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radius||0.09, radius||0.09, len, 16),
    new THREE.MeshPhongMaterial({color: color||0x93c5fd, shininess:60})
  );
  mesh.position.copy(new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
  return mesh;
}
function lonePairCloud(pos) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.38,20,20),
    new THREE.MeshPhongMaterial({color:0xc4b5fd, transparent:true, opacity:0.45, shininess:30})
  );
  mesh.position.set(pos[0]*1.35, pos[1]*1.35, pos[2]*1.35);
  mesh.scale.set(1.4, 0.9, 1.4);
  return mesh;
}
function makeLabel(text, pos, color) {
  const c = document.createElement('canvas'); c.width=128; c.height=64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = color||'#ffffff'; ctx.font='bold 28px Arial';
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text, 64, 32);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c), transparent:true}));
  sp.position.set(pos[0]*1.6, pos[1]*1.6+0.35, pos[2]*1.6);
  sp.scale.set(0.7,0.35,1);
  return sp;
}

/* Arrow for dipole */
function makeArrow(from, to, color) {
  const g = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  const shaft = cylinder(from, to, color, 0.06);
  g.add(shaft);
  const tipGeo = new THREE.ConeGeometry(0.15, 0.35, 12);
  const tipMat = new THREE.MeshPhongMaterial({color});
  const tip = new THREE.Mesh(tipGeo, tipMat);
  tip.position.copy(to);
  tip.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
  g.add(tip);
  return g;
}

function buildMoleculeGroup(data, showLP, showAngle, showDipole) {
  const group = new THREE.Group();
  const center = new THREE.Vector3(0,0,0);
  const atomA = sphere(0.42, 0x1e40af);
  group.add(atomA);
  group.add(makeLabel('A', [0,0.5,0]));

  data.positions.forEach((pos, i) => {
    const v = new THREE.Vector3(...pos);
    const atomX = sphere(0.32, 0x22c55e);
    atomX.position.copy(v);
    group.add(atomX);
    group.add(cylinder(center, v, 0x93c5fd, 0.1));
    group.add(makeLabel('X', pos, '#86efac'));

    if (showAngle && i === 1 && data.positions.length > 1) {
      const v0 = new THREE.Vector3(...data.positions[0]).normalize().multiplyScalar(1.2);
      const v1 = v.clone().normalize().multiplyScalar(1.2);
      const pts = [];
      for (let t=0; t<=20; t++) pts.push(new THREE.Vector3().lerpVectors(v0,v1,t/20).normalize().multiplyScalar(1.2));
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color:0xfbbf24})));
    }

    if (showDipole) {
      const vn = v.clone().normalize();
      const arrowStart = vn.clone().multiplyScalar(0.5);
      const arrowEnd = new THREE.Vector3(0,0,0);
      const arrow = makeArrow(arrowStart, arrowEnd, 0xff6b6b);
      group.add(arrow);
    }
  });

  if (showLP) {
    data.lpPositions.forEach((pos) => {
      group.add(lonePairCloud(pos));
      group.add(makeLabel('E', [pos[0]*1.6, pos[1]*1.6+0.35, pos[2]*1.6], '#c084fc'));
    });
  }
  return group;
}

/* ================================================
   HERO CANVAS
   ================================================ */
let heroRenderer, heroScene, heroCam, heroGroup;

function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const w = canvas.parentElement.clientWidth||400;
  const h = canvas.parentElement.clientHeight||340;
  canvas.width = w; canvas.height = h;
  heroRenderer = createRenderer(canvas, 0x0a0a2e);
  heroScene = createScene();
  heroCam = createCamera(w/h);
  heroCam.position.set(0,0,7);
  heroGroup = buildMoleculeGroup(VSEPR_DATA.AX4, false, false, false);
  heroScene.add(heroGroup);
  heroRenderer.setSize(w, h);
  let t = 0;
  (function animHero() {
    requestAnimationFrame(animHero);
    t += 0.01;
    if (heroGroup) { heroGroup.rotation.y = t; heroGroup.rotation.x = Math.sin(t*0.3)*0.3; }
    if (heroRenderer) heroRenderer.render(heroScene, heroCam);
  })();
}

/* ================================================
   LEARN PAGE
   ================================================ */
let learnRenderer, learnScene, learnCam, learnControls, learnGroup;
let currentShape = 'AX2';
let showLP = true, showAngle = false, showDipole = false, autoRotate = false;
let learnInited = false;

function initLearn() {
  if (learnInited) return; learnInited = true;
  const sel = document.getElementById('shapeSelector');
  SHAPE_ORDER.forEach(key => {
    const d = VSEPR_DATA[key];
    const btn = document.createElement('button');
    btn.className = 'shape-btn' + (key===currentShape?' active':'');
    btn.textContent = d.axe + ' ' + d.name;
    btn.onclick = () => selectShape(key);
    btn.id = 'shapeBtn-' + key;
    sel.appendChild(btn);
  });
  const canvas = document.getElementById('mainCanvas');
  learnRenderer = createRenderer(canvas);
  learnScene = createScene();
  const w = canvas.parentElement.clientWidth||600;
  const h = canvas.parentElement.clientHeight||400;
  learnRenderer.setSize(w, h);
  learnCam = createCamera(w/h);
  learnControls = new THREE.OrbitControls(learnCam, learnRenderer.domElement);
  learnControls.enableDamping = true; learnControls.dampingFactor = 0.08;
  loadShape(currentShape);
  (function animLearn() {
    requestAnimationFrame(animLearn);
    if (learnControls) learnControls.update();
    if (autoRotate && learnGroup) learnGroup.rotation.y += 0.01;
    if (learnRenderer) learnRenderer.render(learnScene, learnCam);
  })();
  new ResizeObserver(() => {
    const c = document.getElementById('mainCanvas');
    if (!c||!learnRenderer) return;
    learnRenderer.setSize(c.parentElement.clientWidth, c.parentElement.clientHeight);
    learnCam.aspect = c.parentElement.clientWidth/c.parentElement.clientHeight;
    learnCam.updateProjectionMatrix();
  }).observe(document.getElementById('mainCanvas').parentElement);
}

function selectShape(key) {
  currentShape = key;
  document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('shapeBtn-' + key);
  if (btn) btn.classList.add('active');
  loadShape(key);
  markVisited(key);
}

function row(label, val) {
  return `<div class="info-row"><span class="info-label">${label}</span><span>${val}</span></div>`;
}

function loadShape(key) {
  if (!learnScene) return;
  const d = VSEPR_DATA[key];
  if (!d) return;
  if (learnGroup) learnScene.remove(learnGroup);
  learnGroup = buildMoleculeGroup(d, showLP, showAngle, showDipole);
  learnScene.add(learnGroup);
  document.getElementById('viewerTitle').textContent = d.axe + ' – ' + d.name + ' (' + d.nameThai + ')';

  // Polarity badge
  const badge = document.getElementById('polarityBadge');
  badge.textContent = d.polar ? '⚡ Polar Molecule (มีขั้ว)' : '⚪ Nonpolar Molecule (ไม่มีขั้ว)';
  badge.className = 'polarity-badge ' + (d.polar ? 'polar' : 'nonpolar');

  document.getElementById('infoCard').innerHTML = `
    <h3>${d.axe} – ${d.name} <small style="font-weight:400;color:var(--text-muted)">${d.nameThai}</small></h3>
    ${row('AXE Formula','<span class="info-tag">'+d.axe+'</span>')}
    ${row('Bond Pair (BP)','<span class="info-val highlight">'+d.bp+'</span>')}
    ${row('Lone Pair (LP)','<span class="info-val highlight">'+d.lp+'</span>')}
    ${row('Steric Number','<span class="info-val">'+d.sn+'</span>')}
    ${row('Electron Geometry','<span class="info-tag">'+d.electronGeom+'</span>')}
    ${row('Molecular Geometry','<span class="info-tag" style="background:#f0fdf4;color:#065f46">'+d.molecularGeom+' ('+d.nameThai+')</span>')}
    ${row('Bond Angle','<strong>'+d.bondAngle+'</strong>')}
    ${row('Hybridization','<strong>'+d.hybridization+'</strong>')}
    ${row('ตัวอย่างโมเลกุล',d.examples.map(e=>'<span class="info-tag">'+e+'</span>').join(''))}
  `;

  document.getElementById('polarityCard').innerHTML = `
    <h4>⚡ Polarity – ขั้วโมเลกุล</h4>
    <div class="dipole-indicator">${d.polar ? '🔴 Polar (มีขั้ว)' : '🟢 Nonpolar (ไม่มีขั้ว)'}</div>
    <p style="margin-top:8px">${d.polarReason}</p>
  `;

  document.getElementById('explainBox').innerHTML = `
    <h4>🧠 คำอธิบาย</h4>
    <p>${d.description}</p><br>
    <p><strong>Electron Geometry</strong> = ${d.electronGeom} (นับ BP+LP = ${d.sn} กลุ่ม)</p>
    <p><strong>Molecular Geometry</strong> = ${d.molecularGeom} (นับเฉพาะอะตอม ${d.bp} ตำแหน่ง)</p>
    ${d.lp>0?'<p>⚠️ Lone Pair '+d.lp+' คู่ผลักพันธะให้แคบลงจากค่าอุดมคติ</p>':'<p>✅ ไม่มี Lone Pair รูปร่างโมเลกุลตรงกับ Electron Geometry</p>'}
  `;
}

function resetView() {
  if (learnCam) learnCam.position.set(0,0,8);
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
function toggleDipole() {
  showDipole = !showDipole;
  document.getElementById('btnDipole').classList.toggle('active', showDipole);
  loadShape(currentShape);
}
function toggleAutoRotate() {
  autoRotate = !autoRotate;
  document.getElementById('btnRotate').classList.toggle('active', autoRotate);
}
function screenshotModel() {
  if (!learnRenderer) return;
  learnRenderer.render(learnScene, learnCam);
  const a = document.createElement('a');
  a.href = learnRenderer.domElement.toDataURL('image/png');
  a.download = 'vsepr-' + currentShape + '.png';
  a.click();
}

/* ================================================
   BUILD PAGE
   ================================================ */
let buildRenderer, buildScene, buildCam, buildControls, buildGroup;
let buildInited = false;

function initBuild() {
  if (buildInited) return; buildInited = true;
  const canvas = document.getElementById('buildCanvas');
  buildRenderer = createRenderer(canvas);
  buildScene = createScene();
  buildRenderer.setSize(canvas.parentElement.clientWidth||500, canvas.parentElement.clientHeight||400);
  buildCam = createCamera((canvas.parentElement.clientWidth||500)/(canvas.parentElement.clientHeight||400));
  buildControls = new THREE.OrbitControls(buildCam, buildRenderer.domElement);
  buildControls.enableDamping = true; buildControls.dampingFactor = 0.08;
  (function animBuild() {
    requestAnimationFrame(animBuild);
    if (buildControls) buildControls.update();
    if (buildGroup) buildGroup.rotation.y += 0.007;
    if (buildRenderer) buildRenderer.render(buildScene, buildCam);
  })();
  new ResizeObserver(() => {
    const c = document.getElementById('buildCanvas');
    if (!c||!buildRenderer) return;
    buildRenderer.setSize(c.parentElement.clientWidth, c.parentElement.clientHeight);
    buildCam.aspect = c.parentElement.clientWidth/c.parentElement.clientHeight;
    buildCam.updateProjectionMatrix();
  }).observe(document.getElementById('buildCanvas').parentElement);
  updateBuild();
}

function updateBuild() {
  const bp = parseInt(document.getElementById('bpSlider').value);
  const lp = parseInt(document.getElementById('lpSlider').value);
  document.getElementById('bpVal').textContent = bp;
  document.getElementById('lpVal').textContent = lp;
  const sn = bp + lp;
  const res = document.getElementById('buildResult');
  if (sn > 6) {
    res.innerHTML = '<div class="build-warn">⚠️ Steric Number ' + sn + ' เกินขอบเขต VSEPR ม.4<br>กรุณาเลือก BP + LP ≤ 6</div>';
    if (buildGroup) { buildScene.remove(buildGroup); buildGroup = null; }
    return;
  }
  const match = findVSEPR(bp, lp);
  if (!match) {
    res.innerHTML = '<div class="build-warn">⚠️ ไม่พบรูปแบบนี้ใน VSEPR</div>';
    return;
  }
  const d = VSEPR_DATA[match];
  res.innerHTML = `<h4>🔬 ผลการสร้างโมเลกุล</h4>
    ${row('AXE Formula','<span class="info-tag">'+d.axe+'</span>')}
    ${row('Steric Number','<strong>'+sn+'</strong>')}
    ${row('Electron Geometry','<span class="info-tag">'+d.electronGeom+'</span>')}
    ${row('Molecular Geometry','<span class="info-tag" style="background:#f0fdf4;color:#065f46">'+d.molecularGeom+' ('+d.nameThai+')</span>')}
    ${row('Bond Angle','<strong>'+d.bondAngle+'</strong>')}
    ${row('Hybridization','<strong>'+d.hybridization+'</strong>')}
    ${row('ขั้วโมเลกุล',d.polar?'<span style="color:#b91c1c;font-weight:700">⚡ มีขั้ว (Polar)</span>':'<span style="color:#065f46;font-weight:700">⚪ ไม่มีขั้ว (Nonpolar)</span>')}
    ${row('ตัวอย่าง',d.examples.map(e=>'<span class="info-tag">'+e+'</span>').join(''))}
    <p style="font-size:.8rem;color:var(--text-muted);margin-top:10px;line-height:1.6">${d.description}</p>`;
  if (buildGroup) buildScene.remove(buildGroup);
  buildGroup = buildMoleculeGroup(d, true, false, false);
  buildScene.add(buildGroup);
}

function findVSEPR(bp, lp) {
  return SHAPE_ORDER.find(key => VSEPR_DATA[key].bp===bp && VSEPR_DATA[key].lp===lp) || null;
}

/* ================================================
   COMPARE PAGE
   ================================================ */
let cmpRenderer1, cmpRenderer2, cmpScene1, cmpScene2, cmpCam1, cmpCam2;
let cmpCtrl1, cmpCtrl2, cmpGroup1, cmpGroup2;
let cmpInited = false;

const INSIGHTS = {
  'AX4|AX3E':'CH₄ ไม่มี Lone Pair มุมพันธะ 109.5° แต่ NH₃ มี LP 1 คู่ ทำให้มุมลดเหลือ ~107°',
  'AX3E|AX2E2':'NH₃ มี LP 1 คู่ มุมพันธะ ~107° แต่ H₂O มี LP 2 คู่ มุมลดเหลือ ~104.5°',
  'AX3|AX2E':'BF₃ ไม่มี LP มุม 120° สมบูรณ์ SO₂ มี LP 1 คู่ ดันพันธะให้แคบลงเหลือ ~118°',
  'AX5|AX4E':'PCl₅ ไม่มี LP เป็น TBP สมบูรณ์ SF₄ มี LP ที่ Equatorial ได้รูปร่าง Seesaw',
  'AX6|AX4E2':'SF₆ ไม่มี LP เป็น Octahedral สมบูรณ์ XeF₄ มี LP 2 คู่ตรงข้ามได้ Square Planar'
};

function initCompare() {
  if (cmpInited) return; cmpInited = true;
  [document.getElementById('cmp1'), document.getElementById('cmp2')].forEach(sel => {
    SHAPE_ORDER.forEach(key => {
      const d = VSEPR_DATA[key];
      const opt = document.createElement('option');
      opt.value = key; opt.textContent = d.axe + ' ' + d.name;
      sel.appendChild(opt);
    });
  });
  document.getElementById('cmp1').value = 'AX4';
  document.getElementById('cmp2').value = 'AX3E';

  function initCR(id) {
    const canvas = document.getElementById(id);
    const ren = createRenderer(canvas, 0x0a0a22);
    const sc = createScene();
    const cam = createCamera(1); cam.position.set(0,0,7);
    ren.setSize(canvas.parentElement.clientWidth||300, canvas.parentElement.clientHeight||200);
    cam.aspect = (canvas.parentElement.clientWidth||300)/(canvas.parentElement.clientHeight||200);
    cam.updateProjectionMatrix();
    const ctrl = new THREE.OrbitControls(cam, ren.domElement);
    ctrl.enableDamping=true; ctrl.dampingFactor=0.08;
    return {ren,sc,cam,ctrl};
  }
  const c1=initCR('compareCanvas1'), c2=initCR('compareCanvas2');
  cmpRenderer1=c1.ren; cmpScene1=c1.sc; cmpCam1=c1.cam; cmpCtrl1=c1.ctrl;
  cmpRenderer2=c2.ren; cmpScene2=c2.sc; cmpCam2=c2.cam; cmpCtrl2=c2.ctrl;

  (function animCmp() {
    requestAnimationFrame(animCmp);
    if (cmpCtrl1) cmpCtrl1.update(); if (cmpCtrl2) cmpCtrl2.update();
    if (cmpGroup1) cmpGroup1.rotation.y += 0.008;
    if (cmpGroup2) cmpGroup2.rotation.y += 0.008;
    if (cmpRenderer1) cmpRenderer1.render(cmpScene1, cmpCam1);
    if (cmpRenderer2) cmpRenderer2.render(cmpScene2, cmpCam2);
  })();

  new ResizeObserver(() => {
    [{r:cmpRenderer1,cam:cmpCam1,id:'compareCanvas1'},{r:cmpRenderer2,cam:cmpCam2,id:'compareCanvas2'}].forEach(({r,cam,id}) => {
      if (!r) return;
      const c = document.getElementById(id);
      if (!c) return;
      r.setSize(c.parentElement.clientWidth||300, c.parentElement.clientHeight||200);
      cam.aspect = (c.parentElement.clientWidth||300)/(c.parentElement.clientHeight||200);
      cam.updateProjectionMatrix();
    });
  }).observe(document.querySelector('.compare-3d-pair'));

  updateCompare();
}

function updateCompare() {
  if (!cmpScene1) return;
  const k1=document.getElementById('cmp1').value, k2=document.getElementById('cmp2').value;
  const d1=VSEPR_DATA[k1], d2=VSEPR_DATA[k2];
  if (cmpGroup1) cmpScene1.remove(cmpGroup1);
  if (cmpGroup2) cmpScene2.remove(cmpGroup2);
  cmpGroup1 = buildMoleculeGroup(d1, true, false, false); cmpScene1.add(cmpGroup1);
  cmpGroup2 = buildMoleculeGroup(d2, true, false, false); cmpScene2.add(cmpGroup2);
  document.getElementById('cmpLabel1').textContent = d1.axe + ' ' + d1.name;
  document.getElementById('cmpLabel2').textContent = d2.axe + ' ' + d2.name;
  document.getElementById('cmpTh1').textContent = d1.axe;
  document.getElementById('cmpTh2').textContent = d2.axe;
  const fields=[['ชื่อรูปร่าง','molecularGeom'],['ชื่อไทย','nameThai'],['Bond Pair','bp'],['Lone Pair','lp'],['Steric Number','sn'],['Electron Geometry','electronGeom'],['Bond Angle','bondAngle'],['Hybridization','hybridization'],['ขั้วโมเลกุล','polar'],['ตัวอย่าง','examples']];
  document.getElementById('compareTbody').innerHTML = fields.map(([lbl,key]) => {
    let v1 = Array.isArray(d1[key]) ? d1[key].join(', ') : (typeof d1[key]==='boolean' ? (d1[key]?'⚡ Polar':'⚪ Nonpolar') : d1[key]);
    let v2 = Array.isArray(d2[key]) ? d2[key].join(', ') : (typeof d2[key]==='boolean' ? (d2[key]?'⚡ Polar':'⚪ Nonpolar') : d2[key]);
    const diff = String(v1)!==String(v2) ? 'style="color:var(--danger);font-weight:700"' : '';
    return `<tr><td>${lbl}</td><td>${v1}</td><td ${diff}>${v2}</td></tr>`;
  }).join('');
  const ins = INSIGHTS[k1+'|'+k2]||INSIGHTS[k2+'|'+k1]||`${d1.axe} BP=${d1.bp} LP=${d1.lp} → ${d1.molecularGeom} | ${d2.axe} BP=${d2.bp} LP=${d2.lp} → ${d2.molecularGeom}`;
  document.getElementById('compareInsight').innerHTML = `<h4>🔍 คำอธิบายเชิงแนวคิด</h4><p>${ins}</p>`;
}

function setPreset(k1, k2) {
  document.getElementById('cmp1').value=k1; document.getElementById('cmp2').value=k2; updateCompare();
}

/* ================================================
   FLASHCARD MODE
   ================================================ */
let fcMode = 'axe2name';
let fcCards = [...SHAPE_ORDER];
let fcIndex = 0;
let fcFlipped = false;
let fcSeen = new Set();
let fcRenderer, fcScene, fcCam, fcGroup;
let fcInited = false;

function initFlashcard() {
  if (!fcInited) {
    fcInited = true;
    const canvas = document.getElementById('fcCanvas');
    if (canvas) {
      fcRenderer = createRenderer(canvas, 0x0d0d2b);
      fcScene = createScene();
      fcCam = createCamera(2);
      fcCam.position.set(0,0,5);
      fcRenderer.setSize(canvas.clientWidth||480, 120);
      fcCam.aspect = (canvas.clientWidth||480)/120;
      fcCam.updateProjectionMatrix();
      (function animFC() {
        requestAnimationFrame(animFC);
        if (fcGroup) fcGroup.rotation.y += 0.015;
        if (fcRenderer) fcRenderer.render(fcScene, fcCam);
      })();
    }
  }
  renderFCCard();
  renderFCTracker();
}

function setFCMode(mode) {
  fcMode = mode;
  document.querySelectorAll('.fc-mode-btn').forEach(b => b.classList.remove('active'));
  const map = {axe2name:'fcMode1', name2axe:'fcMode2', mol2geom:'fcMode3'};
  const el = document.getElementById(map[mode]);
  if (el) el.classList.add('active');
  fcIndex = 0; fcFlipped = false;
  const card = document.getElementById('fcCard');
  if (card) card.classList.remove('flipped');
  renderFCCard();
}

function renderFCCard() {
  const key = fcCards[fcIndex];
  const d = VSEPR_DATA[key];
  const front = document.getElementById('fcFrontContent');
  const back = document.getElementById('fcBackContent');
  document.getElementById('fcCounter').textContent = (fcIndex+1) + ' / ' + fcCards.length;

  if (fcMode === 'axe2name') {
    front.innerHTML = `<div class="fc-main">${d.axe}</div><div class="fc-sub">รูปร่างโมเลกุลชื่ออะไร?</div>`;
    back.innerHTML = `<div class="fc-answer">🔷 ${d.name}</div><div class="fc-answer" style="font-size:1rem;color:var(--secondary)">${d.nameThai}</div><div class="fc-details">BP=${d.bp} | LP=${d.lp} | SN=${d.sn}<br>Electron Geom: ${d.electronGeom}<br>Bond Angle: ${d.bondAngle} | Hybrid: ${d.hybridization}<br>ตัวอย่าง: ${d.examples.join(', ')}</div>`;
  } else if (fcMode === 'name2axe') {
    front.innerHTML = `<div class="fc-main">${d.name}</div><div class="fc-sub">${d.nameThai} — AXE Formula คืออะไร?</div>`;
    back.innerHTML = `<div class="fc-answer">📝 ${d.axe}</div><div class="fc-details">BP=${d.bp} | LP=${d.lp} | SN=${d.sn}<br>Electron Geom: ${d.electronGeom}<br>Bond Angle: ${d.bondAngle}<br>Hybrid: ${d.hybridization}</div>`;
  } else {
    const mol = d.examples[0];
    front.innerHTML = `<div class="fc-main">${mol}</div><div class="fc-sub">โมเลกุลนี้มีรูปร่างแบบใด?</div>`;
    back.innerHTML = `<div class="fc-answer">🔷 ${d.molecularGeom}</div><div class="fc-answer" style="font-size:.95rem">${d.nameThai} (${d.axe})</div><div class="fc-details">Bond Angle: ${d.bondAngle}<br>Hybridization: ${d.hybridization}<br>${d.polar?'⚡ Polar':'⚪ Nonpolar'}</div>`;
  }

  // Mini 3D on back
  if (fcRenderer && fcScene) {
    if (fcGroup) fcScene.remove(fcGroup);
    fcGroup = buildMoleculeGroup(d, true, false, false);
    fcGroup.scale.set(0.65, 0.65, 0.65);
    fcScene.add(fcGroup);
    const canvas = document.getElementById('fcCanvas');
    if (canvas) {
      fcRenderer.setSize(canvas.parentElement.clientWidth||480, 120);
      fcCam.aspect = (canvas.parentElement.clientWidth||480)/120;
      fcCam.updateProjectionMatrix();
    }
  }
  fcSeen.add(key);
  renderFCTracker();
}

function flipCard() {
  fcFlipped = !fcFlipped;
  document.getElementById('fcCard').classList.toggle('flipped', fcFlipped);
}
function fcNext() {
  fcFlipped = false;
  document.getElementById('fcCard').classList.remove('flipped');
  fcIndex = (fcIndex + 1) % fcCards.length;
  renderFCCard();
}
function fcPrev() {
  fcFlipped = false;
  document.getElementById('fcCard').classList.remove('flipped');
  fcIndex = (fcIndex - 1 + fcCards.length) % fcCards.length;
  renderFCCard();
}
function fcShuffle() {
  fcFlipped = false;
  document.getElementById('fcCard').classList.remove('flipped');
  for (let i=fcCards.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [fcCards[i],fcCards[j]]=[fcCards[j],fcCards[i]];
  }
  fcIndex = 0;
  renderFCCard();
}
function renderFCTracker() {
  const tr = document.getElementById('fcTracker');
  if (!tr) return;
  tr.innerHTML = fcCards.map((key,i) => `<div class="fc-dot ${i===fcIndex?'current':''} ${fcSeen.has(key)?'seen':''}" onclick="fcJump(${i})" title="${VSEPR_DATA[key].axe}"></div>`).join('');
}
function fcJump(i) {
  fcFlipped = false;
  document.getElementById('fcCard').classList.remove('flipped');
  fcIndex = i;
  renderFCCard();
}

/* ================================================
   PUZZLE PAGE
   ================================================ */
const PUZZLE_LIST = [
  {mol:'NH₃', key:'AX3E', desc:'Nitrogen มี 5 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ H 3 อะตอม'},
  {mol:'H₂O', key:'AX2E2', desc:'Oxygen มี 6 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ H 2 อะตอม'},
  {mol:'BF₃', key:'AX3', desc:'Boron มี 3 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ F 3 อะตอม'},
  {mol:'CH₄', key:'AX4', desc:'Carbon มี 4 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ H 4 อะตอม'},
  {mol:'PCl₅', key:'AX5', desc:'Phosphorus มี 5 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ Cl 5 อะตอม'},
  {mol:'SF₄', key:'AX4E', desc:'Sulfur มี 6 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ F 4 อะตอม'},
  {mol:'XeF₂', key:'AX2E3', desc:'Xenon มี 8 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ F 2 อะตอม'},
  {mol:'ClF₃', key:'AX3E2', desc:'Chlorine มี 7 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ F 3 อะตอม'},
  {mol:'XeF₄', key:'AX4E2', desc:'Xenon มี 8 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ F 4 อะตอม'},
  {mol:'SO₂', key:'AX2E', desc:'Sulfur มี 6 เวเลนซ์อิเล็กตรอน สร้างพันธะกับ O 2 อะตอม (+ lone pair)'}
];

let puzzleIndex = 0;
let puzzleScore = 0;
let puzzleStreak = 0;
let slotState = {};
let puzzleRenderer, puzzleScene, puzzleCam, puzzleGroup;
let puzzleInited = false;
let draggedPiece = null;

function initPuzzle() {
  if (!puzzleInited) {
    puzzleInited = true;
    const canvas = document.getElementById('puzzleCanvas');
    puzzleRenderer = createRenderer(canvas);
    puzzleScene = createScene();
    puzzleCam = createCamera(1); puzzleCam.position.set(0,0,7);
    puzzleRenderer.setSize(canvas.parentElement.clientWidth||400, canvas.parentElement.clientHeight||400);
    puzzleCam.aspect = (canvas.parentElement.clientWidth||400)/(canvas.parentElement.clientHeight||400);
    puzzleCam.updateProjectionMatrix();
    new THREE.OrbitControls(puzzleCam, puzzleRenderer.domElement);
    (function animPz() {
      requestAnimationFrame(animPz);
      if (puzzleGroup) puzzleGroup.rotation.y += 0.012;
      if (puzzleRenderer) puzzleRenderer.render(puzzleScene, puzzleCam);
    })();
    setupDragDrop();
  }
  loadPuzzle(puzzleIndex);
}

function setupDragDrop() {
  document.querySelectorAll('.puzzle-piece').forEach(piece => {
    piece.addEventListener('dragstart', e => {
      if (piece.classList.contains('used')) { e.preventDefault(); return; }
      draggedPiece = piece;
      e.dataTransfer.effectAllowed = 'move';
    });
  });
  document.querySelectorAll('.drop-slot').forEach(slot => {
    slot.addEventListener('dragover', e => { e.preventDefault(); slot.classList.add('drag-over'); });
    slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
    slot.addEventListener('drop', e => {
      e.preventDefault();
      slot.classList.remove('drag-over');
      if (!draggedPiece) return;
      const slotKey = slot.dataset.slot;
      const pieceType = draggedPiece.dataset.type;
      // Remove previous occupant if any
      if (slotState[slotKey]) {
        const oldPiece = document.getElementById(slotState[slotKey]);
        if (oldPiece) oldPiece.classList.remove('used');
      }
      slotState[slotKey] = draggedPiece.id;
      draggedPiece.classList.add('used');
      slot.querySelector('.slot-label').textContent = pieceType === 'bp' ? '🔗 Bond' : '☁️ Lone';
      slot.className = 'drop-slot ' + (slot.classList.contains('lp-slot') ? 'lp-slot ' : '') + (pieceType==='bp'?'filled-bp':'filled-lp');
      draggedPiece = null;
    });
  });
}

function loadPuzzle(idx) {
  const pz = PUZZLE_LIST[idx % PUZZLE_LIST.length];
  slotState = {};
  // Reset slots
  document.querySelectorAll('.drop-slot').forEach(slot => {
    slot.className = 'drop-slot' + (slot.classList.contains('lp-slot') ? ' lp-slot' : '');
    slot.querySelector('.slot-label').textContent = slot.dataset.slot.startsWith('bp') ? 'Bond '+slot.dataset.slot.slice(2) : 'Lone '+slot.dataset.slot.slice(2);
  });
  // Reset pieces
  document.querySelectorAll('.puzzle-piece').forEach(p => p.classList.remove('used'));

  document.getElementById('puzzleTitle').textContent = 'โจทย์: ' + pz.mol;
  document.getElementById('puzzleDesc').textContent = pz.desc;
  document.getElementById('puzzleMolName').textContent = pz.mol;
  document.getElementById('puzzleFeedback').style.display = 'none';
  document.getElementById('puzzleFeedback').className = 'puzzle-feedback';
  // Show/hide slots based on max possible
  const d = VSEPR_DATA[pz.key];
  const maxBP = d.bp, maxLP = d.lp;
  document.querySelectorAll('.drop-slot').forEach(slot => {
    const num = parseInt(slot.dataset.slot.slice(2));
    const isBP = slot.dataset.slot.startsWith('bp');
    const isLP = slot.dataset.slot.startsWith('lp');
    slot.style.display = (isBP && num <= 6) || (isLP && num <= 3) ? '' : 'none';
  });

  // Hide 3D until correct
  if (puzzleGroup) { puzzleScene.remove(puzzleGroup); puzzleGroup = null; }
}

function checkPuzzle() {
  const pz = PUZZLE_LIST[puzzleIndex % PUZZLE_LIST.length];
  const d = VSEPR_DATA[pz.key];
  let bpCount = 0, lpCount = 0;
  Object.values(slotState).forEach(pid => {
    const piece = document.getElementById(pid);
    if (piece && piece.dataset.type === 'bp') bpCount++;
    if (piece && piece.dataset.type === 'lp') lpCount++;
  });

  const fb = document.getElementById('puzzleFeedback');
  if (bpCount === d.bp && lpCount === d.lp) {
    puzzleScore += 20 + puzzleStreak * 5;
    puzzleStreak++;
    document.getElementById('puzzleScore').textContent = puzzleScore;
    document.getElementById('puzzleStreak').textContent = puzzleStreak;
    fb.className = 'puzzle-feedback correct';
    fb.textContent = `✅ ถูกต้อง! BP=${d.bp} LP=${d.lp} → ${d.molecularGeom} (${d.nameThai}) +${20+((puzzleStreak-1)*5)} คะแนน`;
    fb.style.display = 'block';
    // Show 3D model
    if (puzzleGroup) puzzleScene.remove(puzzleGroup);
    puzzleGroup = buildMoleculeGroup(d, true, false, false);
    puzzleScene.add(puzzleGroup);
  } else {
    puzzleStreak = 0;
    document.getElementById('puzzleStreak').textContent = 0;
    fb.className = 'puzzle-feedback wrong';
    fb.textContent = `❌ ยังไม่ถูก คำตอบที่ถูกต้อง: Bond Pair = ${d.bp}, Lone Pair = ${d.lp} (${d.axe})`;
    fb.style.display = 'block';
  }
}

function resetPuzzle() { loadPuzzle(puzzleIndex); }
function nextPuzzle() { puzzleIndex = (puzzleIndex + 1) % PUZZLE_LIST.length; loadPuzzle(puzzleIndex); }

/* ================================================
   QUIZ SYSTEM
   ================================================ */
const QUESTIONS = [
  {q:'AX₄ มีรูปร่างโมเลกุลแบบใด?',opts:['Tetrahedral','Linear','Trigonal Planar','Bent'],ans:0,explain:'AX₄: BP=4 LP=0 SN=4 รูปร่าง Tetrahedral มุมพันธะ 109.5°'},
  {q:'NH₃ มี AXE Formula แบบใด?',opts:['AX₃E','AX₃','AX₂E','AX₄E'],ans:0,explain:'NH₃: N เป็นอะตอมกลาง BP=3 LP=1 → AX₃E'},
  {q:'H₂O มีมุมพันธะประมาณเท่าใด?',opts:['104.5°','109.5°','120°','107°'],ans:0,explain:'H₂O (AX₂E₂): LP 2 คู่ผลักแรงมาก มุมพันธะลดเหลือ ~104.5°'},
  {q:'AX₄E₂ มีรูปร่างโมเลกุลแบบใด?',opts:['Square Planar','Octahedral','Seesaw','T-shaped'],ans:0,explain:'AX₄E₂: LP 2 คู่ตรงข้ามใน Octahedral → Square Planar'},
  {q:'PCl₅ มี Electron Geometry แบบใด?',opts:['Trigonal Bipyramidal','Octahedral','Tetrahedral','Trigonal Planar'],ans:0,explain:'PCl₅ (AX₅): SN=5 → Electron Geometry = Trigonal Bipyramidal'},
  {q:'Lone Pair ส่งผลต่อมุมพันธะอย่างไร?',opts:['ทำให้มุมพันธะเล็กลง','ทำให้มุมพันธะใหญ่ขึ้น','ไม่มีผล','ทำให้โมเลกุลเป็นเส้นตรง'],ans:0,explain:'LP มีแรงผลักมากกว่า BP จึงดันพันธะให้แคบลง'},
  {q:'XeF₂ มีรูปร่างโมเลกุลแบบใด?',opts:['Linear','Bent','T-shaped','Trigonal Planar'],ans:0,explain:'XeF₂ (AX₂E₃): LP 3 คู่ที่ Equatorial พันธะ Axial สองข้าง → Linear'},
  {q:'SF₄ มีรูปร่างโมเลกุลแบบใด?',opts:['Seesaw','Square Planar','Tetrahedral','T-shaped'],ans:0,explain:'SF₄ (AX₄E): LP 1 คู่ที่ Equatorial ใน TBP → Seesaw'},
  {q:'BrF₅ มีรูปร่างโมเลกุลแบบใด?',opts:['Square Pyramidal','Octahedral','Trigonal Bipyramidal','Square Planar'],ans:0,explain:'BrF₅ (AX₅E): LP 1 คู่ใน Octahedral → Square Pyramidal'},
  {q:'BF₃ มี Hybridization แบบใด?',opts:['sp²','sp³','sp','sp³d'],ans:0,explain:'BF₃ (AX₃): SN=3 → Hybridization = sp²'},
  {q:'CO₂ มี AXE Formula แบบใด?',opts:['AX₂','AX₂E','AX₂E₂','AX₃'],ans:0,explain:'CO₂: C เป็นอะตอมกลาง BP=2 LP=0 → AX₂ Linear'},
  {q:'CH₄ มี Hybridization แบบใด?',opts:['sp³','sp²','sp','sp³d'],ans:0,explain:'CH₄ (AX₄): SN=4 → Hybridization = sp³'},
  {q:'AX₃E มีรูปร่างโมเลกุลแบบใด?',opts:['Trigonal Pyramidal','Tetrahedral','Trigonal Planar','Bent'],ans:0,explain:'AX₃E: LP 1 คู่ใน Tetrahedral → Trigonal Pyramidal'},
  {q:'SF₆ มี Electron Geometry แบบใด?',opts:['Octahedral','Trigonal Bipyramidal','Tetrahedral','Square Planar'],ans:0,explain:'SF₆ (AX₆): SN=6 → Electron Geometry = Octahedral'},
  {q:'AX₂E₂ มี Electron Geometry แบบใด?',opts:['Tetrahedral','Trigonal Planar','Trigonal Bipyramidal','Linear'],ans:0,explain:'AX₂E₂: SN=4 (BP+LP=4) → Electron Geometry = Tetrahedral'},
  {q:'XeF₄ มีรูปร่างโมเลกุลแบบใด?',opts:['Square Planar','Octahedral','Square Pyramidal','Tetrahedral'],ans:0,explain:'XeF₄ (AX₄E₂): LP 2 คู่ตรงข้ามใน Octahedral → Square Planar'},
  {q:'ClF₃ มีรูปร่างโมเลกุลแบบใด?',opts:['T-shaped','Trigonal Planar','Trigonal Pyramidal','Bent'],ans:0,explain:'ClF₃ (AX₃E₂): LP 2 คู่ที่ Equatorial ใน TBP → T-shaped'},
  {q:'AX₅ มี Hybridization แบบใด?',opts:['sp³d','sp³d²','sp³','sp²'],ans:0,explain:'AX₅: SN=5 → Hybridization = sp³d'},
  {q:'SO₂ มี AXE Formula แบบใด?',opts:['AX₂E','AX₂E₂','AX₃','AX₂'],ans:0,explain:'SO₂: BP=2 LP=1 → AX₂E (Bent ~118°)'},
  {q:'NH₃ มีมุมพันธะประมาณเท่าใด?',opts:['107°','109.5°','120°','104.5°'],ans:0,explain:'NH₃ (AX₃E): LP 1 คู่ลดมุมจาก 109.5° เหลือ ~107°'},
  {q:'BeCl₂ มีรูปร่างโมเลกุลแบบใด?',opts:['Linear','Bent','Trigonal Planar','Tetrahedral'],ans:0,explain:'BeCl₂ (AX₂): BP=2 LP=0 SN=2 → Linear มุม 180°'},
  {q:'AX₆ มี Hybridization แบบใด?',opts:['sp³d²','sp³d','sp³','sp²'],ans:0,explain:'AX₆: SN=6 → Hybridization = sp³d²'},
  {q:'PCl₃ มี AXE Formula แบบใด?',opts:['AX₃E','AX₃','AX₄E','AX₂E'],ans:0,explain:'PCl₃: P เป็นอะตอมกลาง BP=3 LP=1 → AX₃E'},
  {q:'ลำดับแรงผลักใดถูกต้อง?',opts:['LP-LP > LP-BP > BP-BP','BP-BP > LP-LP > LP-BP','LP-BP > BP-BP > LP-LP','BP-BP > LP-BP > LP-LP'],ans:0,explain:'LP มีพื้นที่มากกว่า: แรงผลัก LP-LP > LP-BP > BP-BP'},
  {q:'AX₂E มีมุมพันธะเท่าใด?',opts:['~118°','120°','109.5°','104.5°'],ans:0,explain:'AX₂E (Bent): LP 1 คู่ใน Trigonal Planar ลดมุมจาก 120° เหลือ ~118°'},
  {q:'ใน Trigonal Bipyramidal Lone Pair ควรอยู่ตำแหน่งใด?',opts:['Equatorial','Axial','ตรงกลาง','สลับกัน'],ans:0,explain:'LP ที่ Equatorial มีมุม 120° ลดแรงผลักได้ดีกว่า Axial (90°)'},
  {q:'AX₄E มีชื่อว่าอะไร?',opts:['Seesaw','Square Planar','Trigonal Pyramidal','T-shaped'],ans:0,explain:'AX₄E (SF₄): รูปร่างเหมือนไม้กระดานหก = Seesaw'},
  {q:'Steric Number ของ AX₃E₂ คือเท่าใด?',opts:['5','3','4','6'],ans:0,explain:'AX₃E₂: BP=3+LP=2 = SN 5'},
  {q:'BF₃ มีมุมพันธะเท่าใด?',opts:['120°','109.5°','107°','90°'],ans:0,explain:'BF₃ (AX₃): ไม่มี LP มุมพันธะ 120° สมบูรณ์'},
  {q:'โมเลกุลใดมีรูปร่างแบบ Square Pyramidal?',opts:['BrF₅','XeF₄','SF₄','ClF₃'],ans:0,explain:'BrF₅ (AX₅E): LP 1 คู่ใน Octahedral → Square Pyramidal'},
  {q:'H₂O เป็นโมเลกุลแบบใด?',opts:['Polar (มีขั้ว)','Nonpolar (ไม่มีขั้ว)','ไม่สามารถระบุได้','ขึ้นอยู่กับอุณหภูมิ'],ans:0,explain:'H₂O มี LP 2 คู่ รูปร่างงอ Dipole ไม่หักล้าง → Polar'},
  {q:'CO₂ เป็นโมเลกุลแบบใด?',opts:['Nonpolar (ไม่มีขั้ว)','Polar (มีขั้ว)','มีขั้วบางส่วน','ไม่มีพันธะ'],ans:0,explain:'CO₂ (AX₂) เส้นตรง Dipole สองทิศหักล้างกัน → Nonpolar'},
  {q:'SF₄ เป็นโมเลกุลชนิดใด?',opts:['Polar (มีขั้ว)','Nonpolar (ไม่มีขั้ว)','ไม่มีพันธะโควาเลนต์','เป็นไอออน'],ans:0,explain:'SF₄ (Seesaw) รูปร่างไม่สมมาตร Dipole ไม่หักล้าง → Polar'},
  {q:'ข้อใดถูกต้องเกี่ยวกับ AX₂E vs AX₂E₂?',opts:['ทั้งคู่เป็น Bent แต่ Electron Geometry ต่างกัน','ทั้งคู่มีรูปร่างเหมือนกันทุกอย่าง','AX₂E₂ เป็น Linear','AX₂E มี Steric Number มากกว่า'],ans:0,explain:'AX₂E: Electron Geom = Trigonal Planar / AX₂E₂: Electron Geom = Tetrahedral ทั้งคู่เป็น Bent'},
  {q:'การจัด Lone Pair ใน Octahedral ที่มี 2 LP ที่ถูกต้องคือ?',opts:['ตรงข้ามกัน (Trans)','อยู่ติดกัน (Cis)','อยู่ Equatorial','อยู่ Axial ทั้งคู่'],ans:0,explain:'LP 2 คู่ใน Octahedral ควรอยู่ตรงข้าม (Trans) เพื่อลดแรงผลัก LP-LP ได้มากที่สุด'}
];

function shuffle(arr) {
  const a=[...arr];
  for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}

let quizMode = 'normal';
let timerInterval = null;
let timeLeft = 15;
let wrongList = [];

let quizState = {
  questions:[], current:0, lives:3, score:0, hints:3,
  studentName:'', answered:false, finished:false, correct:0
};

function setQuizMode(mode) {
  quizMode = mode;
  document.querySelectorAll('.qmode-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(mode==='normal'?'qmNormal':'qmSpeed').classList.add('active');
}

function startQuiz() {
  const name = document.getElementById('studentName').value.trim();
  if (!name) { alert('กรุณากรอกชื่อผู้เรียนก่อน'); return; }
  quizState = {questions:shuffle(QUESTIONS), current:0, lives:3, score:0, hints:3,
    studentName:name, answered:false, finished:false, correct:0};
  wrongList = [];
  document.getElementById('quizStart').classList.add('hidden');
  document.getElementById('quizOver').classList.add('hidden');
  document.getElementById('quizSummary').classList.add('hidden');
  document.getElementById('quizGame').classList.remove('hidden');
  const timerEl = document.getElementById('hudTimer');
  timerEl.classList.toggle('hidden', quizMode !== 'speed');
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  if (quizMode !== 'speed') return;
  timeLeft = 15;
  document.getElementById('timerNum').textContent = timeLeft;
  document.getElementById('hudTimer').classList.remove('urgent');
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById('timerNum').textContent = timeLeft;
    if (timeLeft <= 5) document.getElementById('hudTimer').classList.add('urgent');
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!quizState.answered) {
        quizState.answered = true;
        quizState.lives--;
        const q = quizState.questions[quizState.current];
        wrongList.push({q:q.q, correct:q.opts[q.ans], explain:q.explain});
        const fb = document.getElementById('quizFeedback');
        fb.className = 'quiz-feedback wrong-fb';
        fb.innerHTML = '⏰ หมดเวลา! คำตอบที่ถูกคือ: <strong>' + q.opts[q.ans] + '</strong><br><small>' + q.explain + '</small>';
        fb.classList.remove('hidden');
        document.querySelectorAll('.option-btn').forEach((b,i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add('correct');
        });
        document.getElementById('hudLives').textContent = '❤️'.repeat(quizState.lives) + '🖤'.repeat(3-quizState.lives);
        if (quizState.lives <= 0) setTimeout(showGameOver, 1200);
        else document.getElementById('btnNext').classList.remove('hidden');
      }
    }
  }, 1000);
}

function renderQuestion() {
  const qs = quizState.questions;
  const i = quizState.current;
  if (i >= qs.length) { showQuizComplete(); return; }
  const q = qs[i];
  quizState.answered = false;

  document.getElementById('hudLives').textContent = '❤️'.repeat(quizState.lives) + '🖤'.repeat(3-quizState.lives);
  document.getElementById('progressBar').style.width = (i/qs.length*100) + '%';
  document.getElementById('hudQ').textContent = `ข้อ ${i+1}/${qs.length}`;
  document.getElementById('hudScore').textContent = quizState.score;
  document.getElementById('levelBadge').textContent = i<10?'⭐ Beginner':i<20?'⭐⭐ Intermediate':'⭐⭐⭐ Advanced';
  document.getElementById('qNum').textContent = `ข้อที่ ${i+1}`;
  document.getElementById('questionText').textContent = q.q;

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

  startTimer();
}

function answerQuestion(idx) {
  if (quizState.answered) return;
  clearInterval(timerInterval);
  quizState.answered = true;
  const q = quizState.questions[quizState.current];
  const correct = idx === q.ans;

  document.querySelectorAll('.option-btn').forEach((b,i) => {
    b.disabled = true;
    if (i === q.ans) b.classList.add('correct');
    if (i === idx && !correct) b.classList.add('wrong');
  });

  const fb = document.getElementById('quizFeedback');
  fb.classList.remove('hidden');
  if (correct) {
    const bonus = quizMode === 'speed' ? Math.max(0, timeLeft) : 0;
    quizState.score += 10 + bonus;
    quizState.correct++;
    fb.className = 'quiz-feedback correct-fb';
    fb.innerHTML = '✅ ถูกต้อง! +' + (10+bonus) + ' คะแนน' + (bonus>0?' (bonus +'+bonus+' วิ)':'') + '<br><small>' + q.explain + '</small>';
  } else {
    quizState.lives--;
    wrongList.push({q:q.q, correct:q.opts[q.ans], explain:q.explain});
    fb.className = 'quiz-feedback wrong-fb';
    fb.innerHTML = '❌ ไม่ถูกต้อง คำตอบที่ถูกคือ: <strong>' + q.opts[q.ans] + '</strong><br><small>' + q.explain + '</small>';
    document.getElementById('hudLives').textContent = '❤️'.repeat(quizState.lives) + '🖤'.repeat(3-quizState.lives);
  }
  document.getElementById('hudScore').textContent = quizState.score;
  if (quizState.lives <= 0) setTimeout(showGameOver, 1200);
  else document.getElementById('btnNext').classList.remove('hidden');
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
  const wrongs = [];
  btns.forEach((b,i) => { if (i!==q.ans && !b.disabled) wrongs.push(i); });
  if (wrongs.length > 0) {
    const pick = wrongs[Math.floor(Math.random()*wrongs.length)];
    btns[pick].disabled = true; btns[pick].style.opacity = '0.3';
  }
  document.getElementById('btnHint').textContent = `💡 ใบ้ (เหลือ ${quizState.hints} ครั้ง)`;
  if (quizState.hints <= 0) document.getElementById('btnHint').disabled = true;
}

function showGameOver() {
  clearInterval(timerInterval);
  document.getElementById('quizGame').classList.add('hidden');
  document.getElementById('quizOver').classList.remove('hidden');
  document.getElementById('quizOverMsg').textContent = `ตอบถูก ${quizState.correct} ข้อ จาก ${quizState.current+1} ข้อ | คะแนน: ${quizState.score}`;
}

function showQuizComplete() {
  clearInterval(timerInterval);
  quizState.finished = true;
  window._quizResult = {
    name: quizState.studentName, score: quizState.score, correct: quizState.correct,
    total: quizState.questions.length,
    date: new Date().toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'})
  };
  document.getElementById('quizGame').classList.add('hidden');
  document.getElementById('quizSummary').classList.remove('hidden');
  renderSummary();
}

function renderSummary() {
  const r = window._quizResult;
  const pct = Math.round(r.correct/r.total*100);
  document.getElementById('summaryNameLine').textContent = r.name + ' | วันที่ ' + r.date;
  document.getElementById('summaryStats').innerHTML = `
    <div class="summary-stat"><div class="summary-stat-num">${r.score}</div><div class="summary-stat-lbl">คะแนนรวม</div></div>
    <div class="summary-stat"><div class="summary-stat-num">${r.correct}/${r.total}</div><div class="summary-stat-lbl">ตอบถูก</div></div>
    <div class="summary-stat"><div class="summary-stat-num">${pct}%</div><div class="summary-stat-lbl">ความแม่นยำ</div></div>
    <div class="summary-stat"><div class="summary-stat-num">${wrongList.length}</div><div class="summary-stat-lbl">ข้อที่ผิด</div></div>
  `;
  const wl = document.getElementById('summaryWrongList');
  if (wrongList.length === 0) {
    wl.innerHTML = '<p style="color:var(--accent);font-weight:600;text-align:center;padding:16px">🎉 ไม่มีข้อที่ผิดเลย! Perfect Score!</p>';
  } else {
    wl.innerHTML = `<h4>📋 ข้อที่ตอบผิด (${wrongList.length} ข้อ)</h4>` +
      wrongList.map((w,i) => `<div class="wrong-item">
        <div class="wrong-item-q">${i+1}. ${w.q}</div>
        <div class="wrong-item-ans">✓ ${w.correct}</div>
      </div>`).join('');
  }
}

function goToCert() { showPage('certificate'); }
function resetQuiz() {
  clearInterval(timerInterval);
  document.getElementById('quizOver').classList.add('hidden');
  document.getElementById('quizSummary').classList.add('hidden');
  document.getElementById('quizStart').classList.remove('hidden');
  document.getElementById('quizGame').classList.add('hidden');
}
function retakeQuiz() { showPage('quiz'); resetQuiz(); }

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
  const pct = Math.round(r.correct/r.total*100);
  let badge, badgeIcon;
  if (pct>=90){badge='VSEPR Master';badgeIcon='🏆';}
  else if (pct>=70){badge='Molecular Explorer';badgeIcon='🥇';}
  else if (pct>=50){badge='Chemistry Learner';badgeIcon='🥈';}
  else{badge='Keep Practicing';badgeIcon='🥉';}
  document.getElementById('certName').textContent = r.name;
  document.getElementById('certScore').textContent = r.score + ' คะแนน';
  document.getElementById('certCorrect').textContent = r.correct + '/' + r.total + ' ข้อ';
  document.getElementById('certBadgeIcon').textContent = badgeIcon;
  document.getElementById('certBadgeLbl').textContent = badge;
  document.getElementById('certDate').textContent = 'วันที่ ' + r.date;
}
function printCert() { window.print(); }

/* ================================================
   INIT
   ================================================ */
window.addEventListener('DOMContentLoaded', () => {
  initHeroCanvas();
  updateProgressTracker();
  showPage('home');
});

window.addEventListener('resize', () => {
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && heroRenderer) {
    heroRenderer.setSize(heroCanvas.parentElement.clientWidth, heroCanvas.parentElement.clientHeight);
    heroCam.aspect = heroCanvas.parentElement.clientWidth/heroCanvas.parentElement.clientHeight;
    heroCam.updateProjectionMatrix();
  }
});

/* ====================================================================
   MOLECULE EXPLORER – DATABASE & ENGINE
   ==================================================================== */

/* ---- Electronegativity Table (Pauling) ---- */
const EN = {
  H:2.20, Li:0.98, Be:1.57, B:2.04, C:2.55, N:3.04, O:3.44, F:3.98,
  Na:0.93, Mg:1.31, Al:1.61, Si:1.90, P:2.19, S:2.58, Cl:3.16,
  Br:2.96, I:2.66, Xe:2.60, Kr:3.00, As:2.18, Se:2.55, Te:2.10,
  Ge:2.01, Sn:1.96, Sb:2.05
};

/* Atom colour palette (CPK-inspired, readable on dark) */
const ATOM_COLOR_HEX = {
  H:0xffffff, C:0x606060, N:0x3050f8, O:0xff2010, F:0x90e050,
  Cl:0x1ff01f, Br:0xa62929, I:0x940094, S:0xffff30, P:0xff8000,
  Si:0xf0c8a0, B:0xffb5b5, Li:0xcc80ff, Na:0xab5cf2, Mg:0x8aff00,
  Al:0xbfa6a6, Xe:0x429eb0, Kr:0x5cb8d1, As:0xbd80e3, Se:0xffa100,
  default:0x22d3ee
};
const ATOM_COLOR_CSS = {
  H:'#e2e8f0', C:'#94a3b8', N:'#818cf8', O:'#f87171', F:'#86efac',
  Cl:'#4ade80', Br:'#a3643c', I:'#c084fc', S:'#facc15', P:'#fb923c',
  Si:'#cbd5e1', B:'#fda4af', Xe:'#67e8f9', Kr:'#7dd3fc', As:'#d8b4fe',
  Se:'#fb923c', default:'#67e8f9'
};
function getAtomColor(sym) { return ATOM_COLOR_HEX[sym] || ATOM_COLOR_HEX.default; }
function getAtomCSS(sym)   { return ATOM_COLOR_CSS[sym]  || ATOM_COLOR_CSS.default; }
function getDelta(s1,s2)   { return Math.abs((EN[s1]||2.5)-(EN[s2]||2.5)); }
function bondType(delta) {
  if (delta < 0.4) return {label:'Nonpolar Cov.',cls:'np',barColor:'#10b981'};
  if (delta < 1.7) return {label:'Polar Cov.',   cls:'pc',barColor:'#f59e0b'};
  return               {label:'Ionic-like',    cls:'il',barColor:'#ef4444'};
}
/* EN scale % position (0.7–4.0 range → 0%–100%) */
function enPct(val) { return Math.min(100, Math.max(0, ((val-0.7)/3.3)*100)); }

/* ---- Molecule Database ---- */
const MOLECULE_DB = [
  /* ========= DIATOMIC ========= */
  {
    id:'HF', formula:'HF', name:'Hydrogen Fluoride', nameThai:'ไฮโดรเจนฟลูออไรด์',
    category:'diatomic', icon:'💧', vseprKey:'AX2',
    shape:'Linear', polar:true,
    netDipoleDir:[0,0,-1],
    atoms:[
      {sym:'H', pos:[0,0, 1.2], r:0.28},
      {sym:'F', pos:[0,0,-1.2], r:0.42}
    ],
    bonds:[{a:0,b:1,order:1}],
    props:{mw:'20.01 g/mol', bp:'-19.5 °C', mp:'-83.6 °C', state:'ก๊าซ', dipole:'1.91 D'},
    teaching:'HF มีขั้วสูงมากเพราะ F มีค่า EN = 3.98 สูงสุดในตารางธาตุ อิเล็กตรอนถูกดึงไปหา F อย่างแรง'
  },
  {
    id:'HCl', formula:'HCl', name:'Hydrogen Chloride', nameThai:'ไฮโดรเจนคลอไรด์',
    category:'diatomic', icon:'💨', vseprKey:'AX2',
    shape:'Linear', polar:true,
    netDipoleDir:[0,0,-1],
    atoms:[
      {sym:'H',  pos:[0,0, 1.2], r:0.28},
      {sym:'Cl', pos:[0,0,-1.2], r:0.42}
    ],
    bonds:[{a:0,b:1,order:1}],
    props:{mw:'36.46 g/mol', bp:'-85.0 °C', mp:'-114.2 °C', state:'ก๊าซ', dipole:'1.11 D'},
    teaching:'HCl มีขั้วน้อยกว่า HF เพราะ Cl มีค่า EN = 3.16 น้อยกว่า F อิเล็กตรอนถูกดึงน้อยกว่า'
  },
  {
    id:'HBr', formula:'HBr', name:'Hydrogen Bromide', nameThai:'ไฮโดรเจนโบรไมด์',
    category:'diatomic', icon:'💨', vseprKey:'AX2',
    shape:'Linear', polar:true,
    netDipoleDir:[0,0,-1],
    atoms:[
      {sym:'H',  pos:[0,0, 1.2], r:0.28},
      {sym:'Br', pos:[0,0,-1.2], r:0.46}
    ],
    bonds:[{a:0,b:1,order:1}],
    props:{mw:'80.91 g/mol', bp:'-66.8 °C', mp:'-86.9 °C', state:'ก๊าซ', dipole:'0.83 D'},
    teaching:'ในอนุกรม HF > HCl > HBr > HI ค่า dipole ลดลง เพราะ EN ของอะตอมฮาโลเจนลดลง'
  },
  {
    id:'N2', formula:'N₂', name:'Nitrogen', nameThai:'ไนโตรเจน',
    category:'diatomic', icon:'💨', vseprKey:'AX2',
    shape:'Linear', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'N', pos:[0,0, 1.1], r:0.38},
      {sym:'N', pos:[0,0,-1.1], r:0.38}
    ],
    bonds:[{a:0,b:1,order:3}],
    props:{mw:'28.01 g/mol', bp:'-196.0 °C', mp:'-210.0 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'N₂ ไม่มีขั้วเพราะอะตอมเหมือนกัน EN เท่ากัน ΔEN = 0 พันธะสามทำให้โมเลกุลแข็งแรงมาก'
  },
  {
    id:'O2', formula:'O₂', name:'Oxygen', nameThai:'ออกซิเจน',
    category:'diatomic', icon:'💨', vseprKey:'AX2',
    shape:'Linear', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'O', pos:[0,0, 1.1], r:0.38},
      {sym:'O', pos:[0,0,-1.1], r:0.38}
    ],
    bonds:[{a:0,b:1,order:2}],
    props:{mw:'32.00 g/mol', bp:'-183.0 °C', mp:'-218.8 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'O₂ ไม่มีขั้วเพราะอะตอมเหมือนกัน แม้ O จะมี EN สูง แต่ทั้งสองข้างดึงเท่ากัน'
  },

  /* ========= TRIATOMIC ========= */
  {
    id:'H2O', formula:'H₂O', name:'Water', nameThai:'น้ำ',
    category:'triatomic', icon:'🌊', vseprKey:'AX2E2',
    shape:'Bent (~104.5°)', polar:true,
    netDipoleDir:[0,-1,0],
    atoms:[
      {sym:'O', pos:[ 0,   0, 0],   r:0.42},
      {sym:'H', pos:[ 0.96, -0.93, 0], r:0.28},
      {sym:'H', pos:[-0.96, -0.93, 0], r:0.28}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],
    lpPositions:[[0,1.2,0],[-0.5,0.9,0.7]],
    props:{mw:'18.02 g/mol', bp:'100.0 °C', mp:'0.0 °C', state:'ของเหลว', dipole:'1.85 D'},
    teaching:'H₂O มีขั้วสูงมาก (1.85 D) เพราะ O มี EN = 3.44 และรูปร่างงอ Lone Pair 2 คู่ดันพันธะลง Net dipole ชี้ขึ้นหา O'
  },
  {
    id:'CO2', formula:'CO₂', name:'Carbon Dioxide', nameThai:'คาร์บอนไดออกไซด์',
    category:'triatomic', icon:'💨', vseprKey:'AX2',
    shape:'Linear (180°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'O', pos:[-1.6, 0, 0], r:0.40},
      {sym:'C', pos:[ 0,   0, 0], r:0.36},
      {sym:'O', pos:[ 1.6, 0, 0], r:0.40}
    ],
    bonds:[{a:0,b:1,order:2},{a:1,b:2,order:2}],
    props:{mw:'44.01 g/mol', bp:'-78.5 °C', mp:'-56.6 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'แม้ C=O แต่ละพันธะมีขั้ว (ΔEN=1.89) แต่โมเลกุลเส้นตรงสมมาตร dipole 2 ทิศหักล้างกัน → ไม่มีขั้ว'
  },
  {
    id:'SO2', formula:'SO₂', name:'Sulfur Dioxide', nameThai:'ซัลเฟอร์ไดออกไซด์',
    category:'triatomic', icon:'⚗️', vseprKey:'AX2E',
    shape:'Bent (~118°)', polar:true,
    netDipoleDir:[0,1,0],
    atoms:[
      {sym:'S', pos:[ 0,    0,    0], r:0.44},
      {sym:'O', pos:[ 1.4,  0.6,  0], r:0.38},
      {sym:'O', pos:[-1.4,  0.6,  0], r:0.38}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],
    lpPositions:[[0,-1.4,0]],
    props:{mw:'64.07 g/mol', bp:'-10.0 °C', mp:'-72.7 °C', state:'ก๊าซ', dipole:'1.63 D'},
    teaching:'SO₂ มีรูปร่างงอ (AX₂E) เพราะ S มี Lone Pair 1 คู่ Net dipole ชี้ออกจาก S ไปทาง O สองข้าง'
  },
  {
    id:'H2S', formula:'H₂S', name:'Hydrogen Sulfide', nameThai:'ไฮโดรเจนซัลไฟด์',
    category:'triatomic', icon:'💨', vseprKey:'AX2E2',
    shape:'Bent (~92°)', polar:true,
    netDipoleDir:[0,-1,0],
    atoms:[
      {sym:'S', pos:[ 0,   0,   0], r:0.46},
      {sym:'H', pos:[ 1.1,-0.95,0], r:0.28},
      {sym:'H', pos:[-1.1,-0.95,0], r:0.28}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],
    props:{mw:'34.08 g/mol', bp:'-60.3 °C', mp:'-85.6 °C', state:'ก๊าซ', dipole:'0.97 D'},
    teaching:'H₂S มีรูปร่างคล้าย H₂O แต่ขั้วน้อยกว่า เพราะ S มี EN ต่ำกว่า O มุมพันธะเล็กกว่าเหลือ ~92°'
  },

  /* ========= ORGANIC ========= */
  {
    id:'CH4', formula:'CH₄', name:'Methane', nameThai:'มีเทน',
    category:'organic', icon:'🔥', vseprKey:'AX4',
    shape:'Tetrahedral (109.5°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'C', pos:[ 0,    0,    0],    r:0.38},
      {sym:'H', pos:[ 1.03, 1.03, 1.03], r:0.28},
      {sym:'H', pos:[ 1.03,-1.03,-1.03], r:0.28},
      {sym:'H', pos:[-1.03, 1.03,-1.03], r:0.28},
      {sym:'H', pos:[-1.03,-1.03, 1.03], r:0.28}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    props:{mw:'16.04 g/mol', bp:'-161.5 °C', mp:'-182.5 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'CH₄ ไม่มีขั้ว แม้ C-H แต่ละพันธะมี ΔEN=0.35 แต่ทรงสี่หน้าสมมาตร dipole ทั้ง 4 ทิศหักล้างสมบูรณ์'
  },
  {
    id:'NH3', formula:'NH₃', name:'Ammonia', nameThai:'แอมโมเนีย',
    category:'organic', icon:'🧪', vseprKey:'AX3E',
    shape:'Trigonal Pyramidal (~107°)', polar:true,
    netDipoleDir:[0,-1,0],
    atoms:[
      {sym:'N', pos:[ 0,   0.4,   0],    r:0.40},
      {sym:'H', pos:[ 1.03,-0.4,  0.6],  r:0.28},
      {sym:'H', pos:[-1.03,-0.4,  0.6],  r:0.28},
      {sym:'H', pos:[ 0,  -0.4, -1.2],   r:0.28}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],
    lpPositions:[[0,1.6,0]],
    props:{mw:'17.03 g/mol', bp:'-33.3 °C', mp:'-77.7 °C', state:'ก๊าซ', dipole:'1.47 D'},
    teaching:'NH₃ มีขั้ว 1.47 D เพราะ N มี EN=3.04 และมี LP 1 คู่ที่ด้านบน Net dipole ชี้จาก H ขึ้นหา N'
  },
  {
    id:'CCl4', formula:'CCl₄', name:'Carbon Tetrachloride', nameThai:'คาร์บอนเตตระคลอไรด์',
    category:'organic', icon:'⚗️', vseprKey:'AX4',
    shape:'Tetrahedral (109.5°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'C',  pos:[ 0,    0,    0],    r:0.36},
      {sym:'Cl', pos:[ 1.1,  1.1,  1.1],  r:0.46},
      {sym:'Cl', pos:[ 1.1, -1.1, -1.1],  r:0.46},
      {sym:'Cl', pos:[-1.1,  1.1, -1.1],  r:0.46},
      {sym:'Cl', pos:[-1.1, -1.1,  1.1],  r:0.46}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    props:{mw:'153.82 g/mol', bp:'76.7 °C', mp:'-23.0 °C', state:'ของเหลว', dipole:'0 D'},
    teaching:'CCl₄ ไม่มีขั้ว แม้ C-Cl แต่ละพันธะมี ΔEN=0.61 แต่ทรงสี่หน้าสมมาตร dipole 4 ทิศหักล้างกัน เหมือน CH₄'
  },
  {
    id:'CHCl3', formula:'CHCl₃', name:'Chloroform', nameThai:'คลอโรฟอร์ม',
    category:'organic', icon:'🧪', vseprKey:'AX4',
    shape:'Tetrahedral (109.5°)', polar:true,
    netDipoleDir:[0,1,0],
    atoms:[
      {sym:'C',  pos:[ 0,    0,    0],    r:0.36},
      {sym:'H',  pos:[ 0,    1.3,  0],    r:0.28},
      {sym:'Cl', pos:[ 1.1, -0.6,  0.9],  r:0.46},
      {sym:'Cl', pos:[-1.1, -0.6,  0.9],  r:0.46},
      {sym:'Cl', pos:[ 0,   -0.6, -1.2],  r:0.46}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    props:{mw:'119.38 g/mol', bp:'61.2 °C', mp:'-63.5 °C', state:'ของเหลว', dipole:'1.04 D'},
    teaching:'CHCl₃ มีขั้วเพราะไม่สมมาตร H แทนที่ Cl 1 ตัว dipole C-H กับ C-Cl ไม่หักล้างกัน Net dipole ชี้ขึ้นหา H'
  },

  /* ========= INORGANIC ========= */
  {
    id:'BF3', formula:'BF₃', name:'Boron Trifluoride', nameThai:'โบรอนไตรฟลูออไรด์',
    category:'inorganic', icon:'⚗️', vseprKey:'AX3',
    shape:'Trigonal Planar (120°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'B', pos:[ 0,    0, 0], r:0.36},
      {sym:'F', pos:[ 1.5,  0, 0], r:0.38},
      {sym:'F', pos:[-0.75, 1.3, 0], r:0.38},
      {sym:'F', pos:[-0.75,-1.3, 0], r:0.38}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1}],
    props:{mw:'67.81 g/mol', bp:'-99.9 °C', mp:'-126.8 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'BF₃ สมมาตรสามเหลี่ยมในระนาบ dipole B-F ทั้ง 3 มุม 120° หักล้างกันสมบูรณ์ → ไม่มีขั้ว'
  },
  {
    id:'PCl5', formula:'PCl₅', name:'Phosphorus Pentachloride', nameThai:'ฟอสฟอรัสเพนตะคลอไรด์',
    category:'inorganic', icon:'⚗️', vseprKey:'AX5',
    shape:'Trigonal Bipyramidal', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'P',  pos:[ 0,    0,  0],  r:0.44},
      {sym:'Cl', pos:[ 1.6,  0,  0],  r:0.46},
      {sym:'Cl', pos:[-0.8,  1.38,0], r:0.46},
      {sym:'Cl', pos:[-0.8, -1.38,0], r:0.46},
      {sym:'Cl', pos:[ 0,   0,  2.0], r:0.46},
      {sym:'Cl', pos:[ 0,   0, -2.0], r:0.46}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:0,b:5,order:1}],
    props:{mw:'208.24 g/mol', bp:'167 °C', mp:'160 °C', state:'ของแข็ง', dipole:'0 D'},
    teaching:'PCl₅ มี TBP สมมาตร Equatorial 3 + Axial 2 dipole หักล้างสมบูรณ์ ΔEN P-Cl = 0.97 แต่ทุกทิศหักล้าง'
  },
  {
    id:'SF4', formula:'SF₄', name:'Sulfur Tetrafluoride', nameThai:'ซัลเฟอร์เตตระฟลูออไรด์',
    category:'inorganic', icon:'⚗️', vseprKey:'AX4E',
    shape:'Seesaw', polar:true,
    netDipoleDir:[0,-1,0],
    atoms:[
      {sym:'S', pos:[ 0,   0,    0],  r:0.44},
      {sym:'F', pos:[ 0,   0,    1.8],r:0.36},
      {sym:'F', pos:[ 0,   0,   -1.8],r:0.36},
      {sym:'F', pos:[ 1.65,0.35, 0],  r:0.36},
      {sym:'F', pos:[-1.65,0.35, 0],  r:0.36}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    lpPositions:[[0,-1.9,0]],
    props:{mw:'108.06 g/mol', bp:'-38.0 °C', mp:'-121.0 °C', state:'ก๊าซ', dipole:'0.63 D'},
    teaching:'SF₄ มีรูปร่าง Seesaw เพราะ LP 1 คู่ที่ Equatorial ΔEN S-F = 1.40 Net dipole ชี้ลงเนื่องจาก LP ดัน'
  },
  {
    id:'SF6', formula:'SF₆', name:'Sulfur Hexafluoride', nameThai:'ซัลเฟอร์เฮกซะฟลูออไรด์',
    category:'inorganic', icon:'⚗️', vseprKey:'AX6',
    shape:'Octahedral (90°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'S', pos:[ 0,  0,  0], r:0.44},
      {sym:'F', pos:[ 1.8,0,  0], r:0.36},
      {sym:'F', pos:[-1.8,0,  0], r:0.36},
      {sym:'F', pos:[ 0,  1.8,0], r:0.36},
      {sym:'F', pos:[ 0, -1.8,0], r:0.36},
      {sym:'F', pos:[ 0,  0,  1.8],r:0.36},
      {sym:'F', pos:[ 0,  0, -1.8],r:0.36}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1},{a:0,b:5,order:1},{a:0,b:6,order:1}],
    props:{mw:'146.06 g/mol', bp:'-63.8 °C', mp:'-64.0 °C', state:'ก๊าซ', dipole:'0 D'},
    teaching:'SF₆ ทรงแปดหน้าสมบูรณ์ dipole S-F 6 ทิศคู่ตรงข้าม หักล้างสมบูรณ์ แม้ ΔEN=1.40 โมเลกุลไม่มีขั้ว'
  },
  {
    id:'XeF2', formula:'XeF₂', name:'Xenon Difluoride', nameThai:'ซีนอนไดฟลูออไรด์',
    category:'noble', icon:'✨', vseprKey:'AX2E3',
    shape:'Linear (180°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'Xe', pos:[ 0,  0, 0],  r:0.50},
      {sym:'F',  pos:[ 0,  0, 2.0],r:0.36},
      {sym:'F',  pos:[ 0,  0,-2.0],r:0.36}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1}],
    lpPositions:[[1.5,0,0],[-0.75,1.3,0],[-0.75,-1.3,0]],
    props:{mw:'169.29 g/mol', bp:'114.35 °C', mp:'129 °C', state:'ของแข็ง', dipole:'0 D'},
    teaching:'XeF₂ เส้นตรง dipole 2 ทิศหักล้างกัน แม้ Xe มี LP 3 คู่ที่ Equatorial แต่โมเลกุลสมมาตรตามแนว Z'
  },
  {
    id:'XeF4', formula:'XeF₄', name:'Xenon Tetrafluoride', nameThai:'ซีนอนเตตระฟลูออไรด์',
    category:'noble', icon:'✨', vseprKey:'AX4E2',
    shape:'Square Planar (90°)', polar:false,
    netDipoleDir:null,
    atoms:[
      {sym:'Xe', pos:[ 0,  0,  0], r:0.50},
      {sym:'F',  pos:[ 1.9,0,  0], r:0.36},
      {sym:'F',  pos:[-1.9,0,  0], r:0.36},
      {sym:'F',  pos:[ 0,  1.9,0], r:0.36},
      {sym:'F',  pos:[ 0, -1.9,0], r:0.36}
    ],
    bonds:[{a:0,b:1,order:1},{a:0,b:2,order:1},{a:0,b:3,order:1},{a:0,b:4,order:1}],
    lpPositions:[[0,0,1.8],[0,0,-1.8]],
    props:{mw:'207.29 g/mol', bp:'115 °C', mp:'-41.2 °C', state:'ของแข็ง', dipole:'0 D'},
    teaching:'XeF₄ สี่เหลี่ยมแบนราบ LP 2 คู่ตรงข้ามกันบนแกน Z หักล้างกัน พันธะ 4 ทิศในระนาบหักล้างกัน → ไม่มีขั้ว'
  }
];

/* ============================================================
   MOLECULE EXPLORER UI
   ============================================================ */
let molInited = false;
let currentMol = null;
let mdRenderer, mdScene, mdCam, mdControls, mdGroup;
let mdSpin = false;
let mdShow = { bond:true, en:true, dipole:true, net:false, lp:false };

function initMolecules() {
  if (!molInited) {
    molInited = true;
    // Category buttons
    document.querySelectorAll('.mol-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mol-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMolGrid(btn.dataset.cat);
      });
    });
    renderMolGrid('all');
  }
}

function renderMolGrid(cat) {
  const grid = document.getElementById('molGrid');
  const list = cat === 'all' ? MOLECULE_DB : MOLECULE_DB.filter(m => m.category === cat);
  grid.innerHTML = list.map(mol => {
    const polarChip = mol.polar
      ? '<span class="mol-card-polarity polar">⚡ Polar</span>'
      : '<span class="mol-card-polarity nonpolar">⚪ Nonpolar</span>';
    return `<div class="mol-card" onclick="openMolDetail('${mol.id}')">
      <div class="mol-card-icon">${mol.icon}</div>
      <div class="mol-card-formula">${mol.formula}</div>
      <div class="mol-card-name">${mol.nameThai}</div>
      <div class="mol-card-shape">${mol.shape.split(' ')[0]}</div><br>
      ${polarChip}
    </div>`;
  }).join('');
}

function openMolDetail(id) {
  currentMol = MOLECULE_DB.find(m => m.id === id);
  if (!currentMol) return;
  document.getElementById('molGrid').style.display = 'none';
  document.getElementById('molCatBar').style.display = 'none';
  const det = document.getElementById('molDetail');
  det.style.display = 'block';

  // Header
  document.getElementById('mdFormula').textContent  = currentMol.formula;
  document.getElementById('mdName').textContent     = currentMol.name;
  document.getElementById('mdNameThai').textContent = currentMol.nameThai;

  // Init / resize 3D
  initMolCanvas();
  buildMolScene();
  renderMolInfoPanel();
}

function closeMolDetail() {
  document.getElementById('molDetail').style.display = 'none';
  document.getElementById('molGrid').style.display   = 'grid';
  document.getElementById('molCatBar').style.display = 'flex';
  if (mdGroup && mdScene) { mdScene.remove(mdGroup); mdGroup = null; }
}

function initMolCanvas() {
  const canvas = document.getElementById('molCanvas');
  if (!canvas) return;
  if (!mdRenderer) {
    mdRenderer = createRenderer(canvas, 0x060618);
    mdScene    = createScene();
    mdCam      = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    mdCam.position.set(0, 0, 9);
    mdControls = new THREE.OrbitControls(mdCam, mdRenderer.domElement);
    mdControls.enableDamping = true;
    mdControls.dampingFactor = 0.07;
    (function animMol() {
      requestAnimationFrame(animMol);
      if (mdControls) mdControls.update();
      if (mdSpin && mdGroup) mdGroup.rotation.y += 0.009;
      if (mdRenderer && mdScene && mdCam) mdRenderer.render(mdScene, mdCam);
    })();
  }
  const w = canvas.parentElement.clientWidth  || 600;
  const h = canvas.parentElement.clientHeight || 380;
  mdRenderer.setSize(w, h);
  mdCam.aspect = w / h;
  mdCam.updateProjectionMatrix();
  mdCam.position.set(0, 0, 9);
  if (mdControls) mdControls.reset();

  new ResizeObserver(() => {
    const c = document.getElementById('molCanvas');
    if (!c || !mdRenderer) return;
    const pw = c.parentElement.clientWidth  || 600;
    const ph = c.parentElement.clientHeight || 380;
    mdRenderer.setSize(pw, ph);
    mdCam.aspect = pw / ph;
    mdCam.updateProjectionMatrix();
  }).observe(canvas.parentElement);
}

/* --- Build full 3D scene for current molecule --- */
function buildMolScene() {
  if (!mdScene || !currentMol) return;
  if (mdGroup) mdScene.remove(mdGroup);
  mdGroup = new THREE.Group();
  const mol = currentMol;

  // --- Atoms ---
  mol.atoms.forEach((at, i) => {
    const color = getAtomColor(at.sym);
    const s = sphere(at.r * 1.6, color);
    s.position.set(...at.pos);
    mdGroup.add(s);

    // Atom symbol label
    const lbl = makeMolLabel(at.sym, at.pos, getAtomCSS(at.sym), 0.55);
    mdGroup.add(lbl);

    // EN label (δ+/δ-)
    if (mdShow.en && i > 0) {
      const central = mol.atoms[0];
      const centralSym = central.sym;
      const atomSym   = at.sym;
      const enC = EN[centralSym] || 2.5;
      const enA = EN[atomSym]   || 2.5;
      const deltaSign = enA > enC ? 'δ-' : (enA < enC ? 'δ+' : '');
      if (deltaSign) {
        const enLbl = makeMolLabel(deltaSign, at.pos, deltaSign==='δ-'?'#f87171':'#60a5fa', 0.42, 0.7);
        mdGroup.add(enLbl);
      }
      // EN on central atom (opposite)
      if (i === 1) {
        const centralSign = enC > enA ? 'δ-' : (enC < enA ? 'δ+' : '');
        if (centralSign) {
          const cLbl = makeMolLabel(centralSign, central.pos, centralSign==='δ-'?'#f87171':'#60a5fa', 0.42, -0.5);
          mdGroup.add(cLbl);
        }
      }
    }
  });

  // --- Bonds ---
  if (mdShow.bond) {
    mol.bonds.forEach(b => {
      const posA = new THREE.Vector3(...mol.atoms[b.a].pos);
      const posB = new THREE.Vector3(...mol.atoms[b.b].pos);
      if (b.order === 1) {
        mdGroup.add(cylinder(posA, posB, 0x7dd3fc, 0.09));
      } else if (b.order === 2) {
        // Double bond: two offset cylinders
        const dir = posB.clone().sub(posA).normalize();
        const perp = new THREE.Vector3(dir.y, -dir.x, 0).normalize().multiplyScalar(0.12);
        mdGroup.add(cylinder(posA.clone().add(perp), posB.clone().add(perp), 0x7dd3fc, 0.065));
        mdGroup.add(cylinder(posA.clone().sub(perp), posB.clone().sub(perp), 0x7dd3fc, 0.065));
      } else if (b.order === 3) {
        const dir = posB.clone().sub(posA).normalize();
        const perp = new THREE.Vector3(dir.y, -dir.x, 0).normalize().multiplyScalar(0.16);
        mdGroup.add(cylinder(posA, posB, 0x7dd3fc, 0.055));
        mdGroup.add(cylinder(posA.clone().add(perp), posB.clone().add(perp), 0x7dd3fc, 0.055));
        mdGroup.add(cylinder(posA.clone().sub(perp), posB.clone().sub(perp), 0x7dd3fc, 0.055));
      }
    });
  }

  // --- Bond Dipole Arrows (δ+ → δ-) ---
  if (mdShow.dipole) {
    mol.bonds.forEach(b => {
      const symA = mol.atoms[b.a].sym;
      const symB = mol.atoms[b.b].sym;
      const enA  = EN[symA] || 2.5;
      const enB  = EN[symB] || 2.5;
      if (Math.abs(enA - enB) < 0.05) return; // skip nonpolar bonds
      // Arrow from δ+ end toward δ- end
      const posA = new THREE.Vector3(...mol.atoms[b.a].pos);
      const posB = new THREE.Vector3(...mol.atoms[b.b].pos);
      const from = enA < enB ? posA : posB; // δ+ end
      const to   = enA < enB ? posB : posA; // δ- end
      const dir  = to.clone().sub(from).normalize();
      const arrowStart = from.clone().add(dir.clone().multiplyScalar(0.55));
      const arrowEnd   = to.clone().sub(dir.clone().multiplyScalar(0.55));
      mdGroup.add(makeMolArrow(arrowStart, arrowEnd, 0xff6b6b));
      // Small cross (δ+) at tail
      const crossGeo = new THREE.CircleGeometry(0.13, 12);
      const crossMat = new THREE.MeshBasicMaterial({color:0x60a5fa, side:THREE.DoubleSide});
      const cross = new THREE.Mesh(crossGeo, crossMat);
      cross.position.copy(arrowStart);
      cross.lookAt(arrowStart.clone().add(new THREE.Vector3(0,0,1)));
      mdGroup.add(cross);
    });
  }

  // --- Net Dipole Arrow ---
  if (mdShow.net && mol.netDipoleDir && mol.polar) {
    const nd = mol.netDipoleDir;
    const netStart = new THREE.Vector3(0,0,0);
    const netEnd   = new THREE.Vector3(nd[0]*2.0, nd[1]*2.0, nd[2]*2.0);
    const netArrow = makeMolArrow(netStart, netEnd, 0xfbbf24);
    netArrow.scale.set(1.2,1.2,1.2);
    mdGroup.add(netArrow);
    // Label "μ"
    const netLbl = makeMolLabel('μ', [nd[0]*2.5, nd[1]*2.5+0.4, nd[2]*2.5], '#fbbf24', 0.55);
    mdGroup.add(netLbl);
  }

  // --- Lone Pairs ---
  if (mdShow.lp && mol.lpPositions) {
    mol.lpPositions.forEach(pos => {
      mdGroup.add(lonePairCloud(pos));
    });
  }

  mdScene.add(mdGroup);

  // Polarity strip
  const strip = document.getElementById('mdPolarityStrip');
  if (mol.polar) {
    strip.textContent = '⚡ POLAR MOLECULE – มีขั้ว (Net Dipole ≠ 0)';
    strip.className = 'mol-polarity-strip polar';
  } else {
    strip.textContent = '⚪ NONPOLAR MOLECULE – ไม่มีขั้ว (Net Dipole = 0)';
    strip.className = 'mol-polarity-strip nonpolar';
  }
}

function makeMolLabel(text, pos, color, scale, yOff) {
  const c = document.createElement('canvas'); c.width=128; c.height=64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = color || '#ffffff';
  ctx.font = 'bold 26px Arial';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 32);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c), transparent:true}));
  const s = scale || 0.55;
  sp.scale.set(s*2, s, 1);
  sp.position.set(pos[0], pos[1] + (yOff !== undefined ? yOff : 0.55), pos[2]);
  return sp;
}

function makeMolArrow(from, to, color) {
  const g   = new THREE.Group();
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  if (len < 0.01) return g;
  // shaft
  const shaftGeo = new THREE.CylinderGeometry(0.055, 0.055, len * 0.75, 14);
  const shaftMat = new THREE.MeshPhongMaterial({color, shininess:60});
  const shaft    = new THREE.Mesh(shaftGeo, shaftMat);
  const midPt    = from.clone().add(dir.clone().normalize().multiplyScalar(len * 0.375));
  shaft.position.copy(midPt);
  shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
  g.add(shaft);
  // arrowhead
  const headGeo = new THREE.ConeGeometry(0.16, 0.38, 14);
  const headMat = new THREE.MeshPhongMaterial({color, shininess:80});
  const head    = new THREE.Mesh(headGeo, headMat);
  head.position.copy(to);
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.clone().normalize());
  g.add(head);
  return g;
}

function mdToggle(key) {
  mdShow[key] = !mdShow[key];
  const map = {bond:'mdBtnBond', en:'mdBtnEN', dipole:'mdBtnDipole', net:'mdBtnNet', lp:'mdBtnLP'};
  const btn = document.getElementById(map[key]);
  if (btn) btn.classList.toggle('active', mdShow[key]);
  buildMolScene();
}
function mdToggleSpin() {
  mdSpin = !mdSpin;
  document.getElementById('mdBtnSpin').classList.toggle('active', mdSpin);
}

/* --- Info Panel --- */
function renderMolInfoPanel() {
  if (!currentMol) return;
  const mol = currentMol;

  /* ---- EN Scale markers ---- */
  const allSyms = [...new Set(mol.atoms.map(a => a.sym))];
  const markers = document.getElementById('enAtomMarkers');
  markers.innerHTML = allSyms.map(sym => {
    const val = EN[sym] || 2.5;
    const pct = enPct(val);
    const css = getAtomCSS(sym);
    return `<div class="en-marker" style="left:${pct}%">
      <div class="en-marker-dot" style="background:${css}"></div>
      <div class="en-marker-label" style="color:${css}">${sym}<br>${val}</div>
    </div>`;
  }).join('');

  /* ---- EN Bond rows ---- */
  const bondPairs = mol.bonds.map(b => {
    const sA = mol.atoms[b.a].sym, sB = mol.atoms[b.b].sym;
    return {pair:`${sA}-${sB}`, delta:getDelta(sA,sB), type:bondType(getDelta(sA,sB))};
  });
  const uniqueBonds = [];
  const seen = new Set();
  bondPairs.forEach(bp => { const k=bp.pair; if (!seen.has(k)){seen.add(k);uniqueBonds.push(bp);} });
  document.getElementById('enBondList').innerHTML = uniqueBonds.map(bp => {
    const barW = Math.min(100, (bp.delta / 3.3) * 100);
    const barColor = bp.type.barColor;
    return `<div class="en-bond-row">
      <span class="en-bond-label">${bp.pair}</span>
      <div class="en-bond-bar-wrap"><div class="en-bond-fill" style="width:${barW}%;background:${barColor}"></div></div>
      <span class="en-bond-val">Δ${bp.delta.toFixed(2)}</span>
      <span class="en-bond-type ${bp.type.cls}">${bp.type.label}</span>
    </div>`;
  }).join('');

  /* ---- Atom cards ---- */
  document.getElementById('mdAtomsGrid').innerHTML = allSyms.map(sym => {
    const val   = EN[sym] || 2.5;
    const css   = getAtomCSS(sym);
    const enPct2 = enPct(val);
    // EN colour: low = blue, high = orange
    const r = Math.round(enPct2*2.55), bl = Math.round(255-enPct2*2.55);
    const enColor = `rgb(${r},100,${bl})`;
    return `<div class="atom-card" style="border-color:${css};background:${css}15">
      <div class="atom-card-sym" style="color:${css}">${sym}</div>
      <div class="atom-card-name">${atomFullName(sym)}</div>
      <div class="atom-card-en" style="background:${css}25;color:${css}">EN = ${val}</div>
    </div>`;
  }).join('');

  /* ---- Bond list ---- */
  document.getElementById('mdBondsList').innerHTML = uniqueBonds.map(bp => {
    const barW  = Math.min(100, (bp.delta / 3.3) * 100);
    const [sA, sB] = bp.pair.split('-');
    const enA   = EN[sA] || 2.5, enB = EN[sB] || 2.5;
    const higher = enA > enB ? sA : sB;
    const lower  = enA > enB ? sB : sA;
    const chipCls = bp.type.cls === 'np' ? 'np' : bp.type.cls === 'pc' ? 'pc' : 'il';
    return `<div class="mol-bond-item">
      <span class="bond-pair-sym">${bp.pair}</span>
      <div class="bond-delta-wrap">
        <div class="bond-delta-bar"><div class="bond-delta-fill" style="width:${barW}%;background:${bp.type.barColor}"></div></div>
        <div class="bond-delta-label">ΔEN = ${bp.delta.toFixed(2)} &nbsp;|&nbsp; ${lower}<sup>δ+</sup> → ${higher}<sup>δ-</sup></div>
        <div class="bond-arrow-info">ลูกศร dipole ชี้จาก ${lower} (δ+) ไปหา ${higher} (δ-)</div>
      </div>
      <span class="bond-type-chip ${chipCls}">${bp.type.label}</span>
    </div>`;
  }).join('');

  /* ---- Polarity box ---- */
  const pBox = document.getElementById('mdPolarityBox');
  if (mol.polar) {
    pBox.innerHTML = `<div class="polarity-verdict polar-v">⚡ Polar Molecule (มีขั้ว)</div>
      <div class="polarity-explain">${mol.teaching}</div>
      <div class="net-dipole-row"><span class="net-dipole-arrow">🧭</span><span>Net Dipole ≠ 0 — เปิด Net Dipole Arrow เพื่อดูทิศทาง μ</span></div>
      <div class="dipole-legend">
        <div class="legend-item"><div class="legend-dot" style="background:#ff6b6b"></div>Bond dipole arrow</div>
        <div class="legend-item"><div class="legend-dot" style="background:#fbbf24"></div>Net dipole (μ)</div>
        <div class="legend-item"><div class="legend-dot" style="background:#f87171"></div>δ− (EN สูง)</div>
        <div class="legend-item"><div class="legend-dot" style="background:#60a5fa"></div>δ+ (EN ต่ำ)</div>
      </div>`;
  } else {
    pBox.innerHTML = `<div class="polarity-verdict nonpolar-v">⚪ Nonpolar Molecule (ไม่มีขั้ว)</div>
      <div class="polarity-explain">${mol.teaching}</div>
      <div class="net-dipole-row"><span>Net Dipole = 0 — Bond dipole ทุกเส้นหักล้างกันสมบูรณ์</span></div>
      <div class="dipole-legend">
        <div class="legend-item"><div class="legend-dot" style="background:#ff6b6b"></div>Bond dipole arrow</div>
        <div class="legend-item"><div class="legend-dot" style="background:#f87171"></div>δ− (EN สูง)</div>
        <div class="legend-item"><div class="legend-dot" style="background:#60a5fa"></div>δ+ (EN ต่ำ)</div>
      </div>`;
  }

  /* ---- Properties ---- */
  const p = mol.props;
  document.getElementById('mdPropsGrid').innerHTML = [
    ['⚖️ MW', p.mw], ['🌡️ จุดเดือด', p.bp],
    ['🧊 จุดหลอมเหลว', p.mp], ['🫙 สถานะ (25°C)', p.state],
    ['🧭 Dipole Moment', p.dipole], ['🔷 รูปร่าง', mol.shape]
  ].map(([lbl,val]) => `<div class="prop-item"><div class="prop-label">${lbl}</div><div class="prop-val">${val}</div></div>`).join('');

  /* ---- Teaching note ---- */
  document.getElementById('mdTeachingBox').innerHTML = `<h4>🎓 บทเรียนจากโมเลกุลนี้</h4><p>${mol.teaching}</p>`;
}

function atomFullName(sym) {
  const names = {H:'Hydrogen',C:'Carbon',N:'Nitrogen',O:'Oxygen',F:'Fluorine',Cl:'Chlorine',
    Br:'Bromine',I:'Iodine',S:'Sulfur',P:'Phosphorus',B:'Boron',Si:'Silicon',
    Xe:'Xenon',Kr:'Krypton',Na:'Sodium',Li:'Lithium',As:'Arsenic',Se:'Selenium'};
  return names[sym] || sym;
}

/* Hook showPage to init molecules */
const _origShowPage = showPage;
// patch showPage to call initMolecules
const _patchedShowPage = function(id) {
  _origShowPage(id);
  if (id === 'molecules') initMolecules();
};
// Override nav links to use patched version
document.querySelectorAll('.nav-link').forEach(link => {
  link.onclick = function(e) { e.preventDefault(); _patchedShowPage(link.dataset.page); };
});
// Also patch global onclick buttons already in HTML
window.showPage = _patchedShowPage;
