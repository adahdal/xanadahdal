/* Escena 3D de scroll: siete flores de loto con volumen (Three.js, MIT). Geometria, luz y camara propias.
   Compilar: ver fuentes/LEEME-3D.txt */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, ACESFilmicToneMapping, SRGBColorSpace, PMREMGenerator,
  BufferGeometry, Float32BufferAttribute, InstancedMesh, MeshPhysicalMaterial, MeshStandardMaterial, DoubleSide,
  DirectionalLight, PointLight, Vector3, Quaternion, Matrix4, Object3D, CatmullRomCurve3, CylinderGeometry, SphereGeometry,
  Mesh, Sprite, SpriteMaterial, CanvasTexture, AdditiveBlending, Points, PointsMaterial, Group, MathUtils
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

var TAU = Math.PI * 2, FIX = location.search.indexOf('xdfijo') > -1; /* solo para grabar video */
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function ss(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

/* superficie del petal: u a lo largo (0 base, 1 punta), v a lo ancho (-1..1) */
function surf(u, v, L, W, bend, cup) {
  var w = W * Math.pow(Math.sin(Math.PI * Math.pow(u, .8)), .85);
  var x = v * w;
  return [x, u * L, -bend * L * u * u + cup * x * x / W];
}
function petalGeo(L, W, bend, cup) {
  var U = 12, V = 6, pos = [], col = [], idx = [];
  for (var i = 0; i <= U; i++) for (var j = 0; j <= V; j++) {
    var u = i / U, v = j / V * 2 - 1, p = surf(u, v, L, W, bend, cup);
    pos.push(p[0], p[1], p[2]);
    var k = (.5 + .5 * ss(0, .55, u)) * (1 - .14 * v * v);
    col.push(k, k, k);
  }
  for (i = 0; i < U; i++) for (j = 0; j < V; j++) {
    var a = i * (V + 1) + j, b = a + 1, c = a + V + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  var g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* filete metalico fino siguiendo el contorno del petal */
function rimGeo(L, W, bend, cup) {
  var N = 28, pos = [], idx = [], s, i, base = 0;
  for (s = -1; s <= 1; s += 2) {
    base = pos.length / 3;
    for (i = 0; i <= N; i++) {
      var u = .02 + .98 * i / N, o = surf(u, s, L, W, bend, cup), n = surf(u, s * .93, L, W, bend, cup);
      pos.push(o[0], o[1], o[2] + .004, n[0], n[1], n[2] + .004);
    }
    for (i = 0; i < N; i++) { var a = base + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  var g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/* siete flores. n = petalos segun las fuentes citadas; color decorativo, sin significado atribuido */
var FL = [
  { n: 4,  rows: [{ n: 4,  r0: .16, L: .95, W: .44, open: 1.08, bend: .42, cup: .55, off: Math.PI / 4 }], col: 0x8b6a4a },
  { n: 6,  rows: [{ n: 6,  r0: .2,  L: 1.05, W: .4, open: 1.12, bend: .4, cup: .55, off: .26 }], col: 0xa67c62 },
  { n: 10, rows: [{ n: 10, r0: .24, L: 1.14, W: .33, open: 1.14, bend: .38, cup: .5, off: .15 }], col: 0xb8945a },
  { n: 12, rows: [{ n: 12, r0: .26, L: 1.22, W: .31, open: 1.16, bend: .36, cup: .5, off: .1 }], col: 0x7a9478 },
  { n: 16, rows: [{ n: 16, r0: .3,  L: 1.3, W: .28, open: 1.18, bend: .34, cup: .5, off: 0 }], col: 0x6f8b96 },
  { n: 2,  rows: [{ n: 2,  r0: .12, L: 1.55, W: .66, open: 1.32, bend: .3, cup: .45, off: Math.PI / 2 }], col: 0x7f7899 },
  { n: 0,  rows: [{ n: 36, r0: .34, L: 1.05, W: .17, open: .78, bend: .3, cup: .4, off: 0 },
                  { n: 24, r0: .24, L: .85,  W: .15, open: .42, bend: .25, cup: .4, off: .13 }], col: 0xd4aa72 }
];
var NAMES = ['Muladhara', 'Svadhisthana', 'Manipura', 'Anahata', 'Vishuddha', 'Ajna', 'Sahasrara'];
var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

function glowTex() {
  var c = document.createElement('canvas'); c.width = c.height = 64;
  var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,225,170,1)'); g.addColorStop(.35, 'rgba(230,180,110,.35)'); g.addColorStop(1, 'rgba(200,150,80,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export function start(sec, onFail) {
  var stage = sec.querySelector('.xd-lotus-stage');
  var mobile = matchMedia('(max-width: 700px)').matches;
  var es = (document.documentElement.lang || 'es').slice(0, 2) !== 'en';
  var canvas = document.createElement('canvas'); canvas.className = 'xd-lotus-gl';
  stage.insertBefore(canvas, stage.firstChild);
  var renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { canvas.remove(); onFail(); return; }
  renderer.setClearColor(0x1e1c18, 1);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = .92;
  renderer.outputColorSpace = SRGBColorSpace;
  var maxDpr = mobile ? 1.5 : 2;
  var scene = new Scene();
  scene.fog = new Fog(0x1e1c18, 9, 26);
  var pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .32;
  var camera = new PerspectiveCamera(36, 1, .1, 60);

  var key = new DirectionalLight(0xffd6a0, 1.25); key.position.set(-4, 6, 5); scene.add(key);
  var rim = new DirectionalLight(0x86a6b8, .9); rim.position.set(5, 3, -6); scene.add(rim);
  var warm = new PointLight(0xffc98a, 3, 8, 1.8); scene.add(warm);

  var petalMat = new MeshPhysicalMaterial({ vertexColors: true, roughness: .55, metalness: .08, side: DoubleSide,
    sheen: .4, sheenRoughness: .5, sheenColor: new Color(0xd4aa72), clearcoat: .3, clearcoatRoughness: .45 });
  var rimMat = new MeshStandardMaterial({ color: 0xd4aa72, metalness: .95, roughness: .32, side: DoubleSide });
  var bronze = new MeshStandardMaterial({ color: 0x6e5236, metalness: .8, roughness: .45 });
  var gold = new MeshStandardMaterial({ color: 0xd4aa72, metalness: .95, roughness: .3 });
  var bindu = new MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffb860, emissiveIntensity: 0, roughness: .4 });
  var gtex = glowTex();
  var geos = [];

  var flowers = FL.map(function (f, i) {
    var g = new Group(); scene.add(g);
    var rows = f.rows.map(function (r, ri) {
      var pg = petalGeo(r.L, r.W, r.bend, r.cup), rg = rimGeo(r.L, r.W, r.bend, r.cup); geos.push(pg, rg);
      var pm_ = new InstancedMesh(pg, petalMat, r.n), rm = new InstancedMesh(rg, rimMat, r.n);
      rm.instanceMatrix = pm_.instanceMatrix;
      var c = new Color(f.col); if (ri === 1) c.offsetHSL(0, -.05, .06);
      for (var k = 0; k < r.n; k++) pm_.setColorAt(k, c);
      pm_.frustumCulled = rm.frustumCulled = false; g.add(pm_); g.add(rm);
      return { r: r, mesh: pm_, m: rm };
    });
    var rec = new Mesh(new CylinderGeometry(.1, .15, .07, 28), bronze); geos.push(rec.geometry); rec.position.y = .02; g.add(rec);
    var bd = new Mesh(new SphereGeometry(.065, 20, 14), bindu.clone()); geos.push(bd.geometry); bd.position.y = .1; g.add(bd);
    var sp = new Sprite(new SpriteMaterial({ map: gtex, blending: AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
    sp.position.y = .16; g.add(sp);
    /* estambres: filamentos dorados finos, aparecen con la apertura */
    var ns = Math.min(24, 8 + (f.n || 16)), sg = new CylinderGeometry(.004, .012, 1, 5); geos.push(sg);
    var st = new InstancedMesh(sg, gold, ns); st.frustumCulled = false; g.add(st);
    return { g: g, rows: rows, rec: rec, bd: bd, sp: sp, st: st, ns: ns, e: 0, dir: i % 2 ? -1 : 1 };
  });
  var axisGeo = new CylinderGeometry(.006, .006, 1, 6); geos.push(axisGeo);
  var axis = new Mesh(axisGeo, gold); scene.add(axis);

  var dustN = mobile ? 110 : 240, dp = new Float32Array(dustN * 3);
  for (var d = 0; d < dustN; d++) {
    var a = Math.random() * TAU, rr = 1.2 + Math.random() * 4.5;
    dp[d * 3] = Math.cos(a) * rr; dp[d * 3 + 1] = -2 + Math.random() * 11; dp[d * 3 + 2] = Math.sin(a) * rr;
  }
  var dg = new BufferGeometry(); dg.setAttribute('position', new Float32BufferAttribute(dp, 3)); geos.push(dg);
  var dust = new Points(dg, new PointsMaterial({ map: gtex, color: 0xe8c48a, size: .13, transparent: true, opacity: .55,
    blending: AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  scene.add(dust);

  /* recorrido de camara en unidades de indice de flor (y se multiplica por la separacion) */
  var f = 1, R = 5.3, ck = [], tk = [];
  function buildPath() {
    ck = [new Vector3(2.6 * f, .1, 7.4 * f)]; tk = [new Vector3(0, .55, 0)];
    for (var i = 0; i < 7; i++) {
      var an = .5 + i * .85, rad = R * f * (i === 5 ? .95 : 1);
      ck.push(new Vector3(Math.sin(an) * rad, i + 1.5, Math.cos(an) * rad)); tk.push(new Vector3(0, i + .2, 0));
    }
    ck.push(new Vector3(5.5 * Math.sqrt(f), 3.4, 11.5 * f)); tk.push(new Vector3(0, 2.85, 0));
    camCurve = new CatmullRomCurve3(ck, false, 'catmullrom', .5); tgtCurve = new CatmullRomCurve3(tk, false, 'catmullrom', .5);
  }
  var camCurve, tgtCurve;

  var cap = document.createElement('div'); cap.className = 'xd-lotus-cap'; cap.setAttribute('aria-hidden', 'true');
  var capN = document.createElement('span'), capT = document.createElement('span'); cap.appendChild(capN); cap.appendChild(capT); stage.appendChild(cap);
  var capI = -1;
  function caption(i) {
    if (i === capI) return; capI = i; cap.style.opacity = i < 0 ? 0 : 1; if (i < 0) return;
    var n = FL[i].n, txt = i === 6 ? (es ? 'corona de pétalos' : 'crown of petals') : n + (es ? ' pétalos' : ' petals');
    capN.textContent = ROM[i] + '  '; capT.textContent = NAMES[i] + ' · ' + txt;
  }

  var W = 1, H = 1;
  function resize() {
    var r = stage.getBoundingClientRect(); W = Math.max(2, Math.round(r.width)); H = Math.max(2, Math.round(r.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr)); renderer.setSize(W, H, false);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    var asp = W / H; camera.aspect = asp; f = asp < 1 ? 1 + (1 - asp) * 1.25 : 1;
    camera.setViewOffset(W, H, 0, -.05 * H, W, H); /* baja la composicion bajo la navegacion */
    camera.updateProjectionMatrix(); buildPath();
  }
  resize();
  var ro = new ResizeObserver(resize); ro.observe(stage);

  var q = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), YA = new Vector3(0, 1, 0), XA = new Vector3(1, 0, 0), ZA = new Vector3(0, 0, 1);
  var v = new Vector3(), one = new Vector3(), mat = new Matrix4(), sc = new Vector3();
  function layout(fl, i, t, gyaw) {
    fl.rows.forEach(function (row, ri) {
      var r = row.r, th0 = -.1;
      for (var k = 0; k < r.n; k++) {
        var dly = (k / r.n) * .38 + ri * .12;
        var qq = ss(0, 1, clamp((fl.e * 1.55 - dly) / 1, 0, 1));
        var wob = Math.sin(t * .9 + k * 1.7 + i) * .025 * qq;
        var th = th0 + (r.open - th0) * qq + wob;
        var phi = r.off + k / r.n * TAU + gyaw + (1 - qq) * .35 * fl.dir;
        q.setFromAxisAngle(YA, phi); q2.setFromAxisAngle(XA, th); q3.setFromAxisAngle(YA, (1 - qq) * .5 * fl.dir);
        q.multiply(q2).multiply(q3);
        v.set(0, 0, r.r0 + .05 * qq).applyQuaternion(q.setFromAxisAngle(YA, phi)); /* posicion de la base */
        q.setFromAxisAngle(YA, phi).multiply(q2).multiply(q3);
        var s = .5 + .5 * qq; one.set(s, s, s);
        mat.compose(v, q, one); row.mesh.setMatrixAt(k, mat);
      }
      row.mesh.instanceMatrix.needsUpdate = true;
    });
    for (var j = 0; j < fl.ns; j++) {
      var a = j / fl.ns * TAU * 2.4 + gyaw, rad = .04 + (j % 3) * .035, h = (.16 + (j % 4) * .06) * fl.e;
      q.setFromAxisAngle(YA, a); v.set(rad, .08 + h / 2, 0).applyQuaternion(q);
      q2.setFromAxisAngle(ZA, -.35 * fl.e * (1 + (j % 3) * .3)); q.multiply(q2);
      sc.set(1, Math.max(.001, h), 1); mat.compose(v, q, sc); fl.st.setMatrixAt(j, mat);
    }
    fl.st.instanceMatrix.needsUpdate = true;
  }

  var target = 0, cur = 0, visible = false, raf = 0, last = 0, t0 = performance.now(), lost = false;
  function prog() {
    var r = sec.getBoundingClientRect(), vh = window.innerHeight;
    return clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
  }
  function frame(now) {
    raf = 0; if (!visible || lost) return;
    var dt = Math.min(.1, (now - last) / 1000 || .016); last = now;
    target = prog(); cur += (target - cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(target - cur) < 1e-4) cur = target; if (FIX) cur = target;
    var t = (now - t0) / 1000, p = cur;
    for (var i = 0; i < 7; i++) {
      var c = (i + 1) / 8; flowers[i].e = ss(c - .095, c + .03, p);
    }
    var S = 2.2 - .95 * ss(.86, .99, p);
    for (i = 0; i < 7; i++) {
      var fl = flowers[i]; fl.g.position.y = i * S;
      layout(fl, i, t, fl.dir * (p * 1.4 + t * .05) + i * .5);
      fl.bd.material.emissiveIntensity = .2 + 1.6 * fl.e; fl.sp.material.opacity = .08 + .5 * fl.e; var gs = 1.2 + 1.6 * fl.e; fl.sp.scale.set(gs, gs, 1);
    }
    axis.position.y = 3 * S; axis.scale.y = 6 * S + 4;
    var cp = camCurve.getPoint(p), tp = tgtCurve.getPoint(p);
    camera.position.set(cp.x, cp.y * S, cp.z); camera.lookAt(tp.x, tp.y * S, tp.z);
    var act = clamp(p * 8 - 1, 0, 6); warm.position.set(0, act * S + 1.1, 0); warm.intensity = 2.2 + 1.6 * (1 - ss(.85, 1, p));
    dust.rotation.y = t * .02 + p * .6; dust.position.y = Math.sin(t * .15) * .2;
    caption(p < .05 || p > .93 ? -1 : clamp(Math.round(p * 8 - 1), 0, 6));
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  var io = new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }, { rootMargin: '10% 0px' });
  io.observe(sec);
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); teardown(); onFail(); });
  function teardown() {
    io.disconnect(); ro.disconnect(); canvas.remove(); cap.remove();
    geos.forEach(function (g) { g.dispose(); }); renderer.dispose();
  }
  sec.classList.add('xd3-on');
  return { teardown: teardown };
}
