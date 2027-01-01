/* Escena 3D de scroll: siete flores de loto con volumen (Three.js, MIT). Geometria, luz y camara propias.
   Compilar: ver fuentes/LEEME-3D.txt */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, ACESFilmicToneMapping, SRGBColorSpace, PMREMGenerator,
  BufferGeometry, Float32BufferAttribute, InstancedMesh, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, DoubleSide,
  DirectionalLight, PointLight, HemisphereLight, Vector3, Quaternion, Matrix4, Object3D, CatmullRomCurve3, CylinderGeometry, SphereGeometry,
  Mesh, Sprite, SpriteMaterial, CanvasTexture, AdditiveBlending, Points, PointsMaterial, Group, MathUtils
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

var TAU = Math.PI * 2, FIX = typeof __XD_REC__ !== 'undefined' && __XD_REC__; /* solo en la compilacion de grabacion, fuera del sitio */
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function ss(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

/* superficie del petal: u a lo largo (0 base, 1 punta), v a lo ancho (-1..1) */
function surf(u, v, L, W, bend, cup) {
  var w = W * Math.pow(Math.sin(Math.PI * Math.pow(u, .85)), .55) * (.4 + .6 * ss(0, .32, u)); /* contorno de lente con punta redondeada */
  var x = v * w;
  return [x, u * L, -bend * L * Math.pow(u, 1.7) + .07 * L * Math.pow(u, 5) + cup * x * x / W];
}
function petalGeo(L, W, bend, cup) {
  var U = 22, V = 12, pos = [], col = [], idx = [];
  for (var i = 0; i <= U; i++) for (var j = 0; j <= V; j++) {
    var u = i / U, v = j / V * 2 - 1, p = surf(u, v, L, W, bend, cup);
    pos.push(p[0], p[1], p[2]);
    var k = (.52 + .48 * ss(0, .6, u)) * (1 - .1 * v * v);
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
  var N = 40, pos = [], idx = [], s, i, base = 0;
  for (s = -1; s <= 1; s += 2) {
    base = pos.length / 3;
    for (i = 0; i <= N; i++) {
      var u = .02 + .98 * i / N, o = surf(u, s, L, W, bend, cup), n = surf(u, s * .975, L, W, bend, cup);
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
  { n: 4,  rows: [{ n: 4,  r0: .16, L: .95, W: .44, open: 1.08, bend: .3, cup: .42, off: Math.PI / 4 }], col: 0xc4806a },
  { n: 6,  rows: [{ n: 6,  r0: .2,  L: 1.05, W: .4, open: 1.12, bend: .3, cup: .42, off: .26 }], col: 0xd49a66 },
  { n: 10, rows: [{ n: 10, r0: .24, L: 1.14, W: .33, open: 1.14, bend: .28, cup: .4, off: .15 }], col: 0xc9a83f },
  { n: 12, rows: [{ n: 12, r0: .26, L: 1.22, W: .31, open: 1.16, bend: .28, cup: .4, off: .1 }], col: 0x86aa74 },
  { n: 16, rows: [{ n: 16, r0: .3,  L: 1.3, W: .28, open: 1.18, bend: .26, cup: .4, off: 0 }], col: 0x78a2b8 },
  { n: 2,  rows: [{ n: 2,  r0: .12, L: 1.55, W: .66, open: 1.32, bend: .3, cup: .45, off: Math.PI / 2 }], col: 0x9a88c4 },
  { n: 0,  rows: [{ n: 36, r0: .34, L: 1.05, W: .17, open: .78, bend: .3, cup: .4, off: 0 },
                  { n: 24, r0: .24, L: .85,  W: .15, open: .42, bend: .25, cup: .4, off: .13 }], col: 0xdcc48e }
];
var NAMES = ['Muladhara', 'Svadhisthana', 'Manipura', 'Anahata', 'Vishuddha', 'Ajna', 'Sahasrara'];
var ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

function shadowTex() {
  var c = document.createElement('canvas'); c.width = c.height = 64;
  var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(70,48,28,.55)'); g.addColorStop(.55, 'rgba(90,64,38,.22)'); g.addColorStop(1, 'rgba(90,64,38,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}
function glowTex() {
  var c = document.createElement('canvas'); c.width = c.height = 64;
  var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,236,200,.9)'); g.addColorStop(.4, 'rgba(240,205,150,.3)'); g.addColorStop(1, 'rgba(230,190,130,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export function start(sec, onFail) {
  var stage = sec.querySelector('.xd-lotus-stage');
  var mobile = matchMedia('(max-width: 700px)').matches;
  var es = (document.documentElement.lang || 'es').slice(0, 2) !== 'en';
  var canvas = document.createElement('canvas'); canvas.className = 'xd-lotus-gl'; canvas.setAttribute('aria-hidden', 'true');
  stage.insertBefore(canvas, stage.firstChild);
  var renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { canvas.remove(); onFail(); return; }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = .88;
  renderer.outputColorSpace = SRGBColorSpace;
  var maxDpr = mobile ? 1.5 : 2;
  var scene = new Scene();
  var pm = new PMREMGenerator(renderer);
  var room = new RoomEnvironment(); scene.environment = pm.fromScene(room, .04).texture; room.dispose(); scene.environmentIntensity = .5;
  var camera = new PerspectiveCamera(36, 1, .1, 60);

  var key = new DirectionalLight(0xffe2b8, 2.1); key.position.set(-4, 6, 5); scene.add(key);
  var rim = new DirectionalLight(0xbcd0dc, 1.15); rim.position.set(5, 3, -6); scene.add(rim);
  var warm = new PointLight(0xffd9a8, 1.6, 8, 1.8); scene.add(warm); scene.add(new HemisphereLight(0xfff3e0, 0x6b5a48, .6));

  var petalMat = mobile
    ? new MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: 0, side: DoubleSide, emissive: new Color(0x2b2118), emissiveIntensity: .22 })
    : new MeshPhysicalMaterial({ vertexColors: true, roughness: .5, metalness: 0, side: DoubleSide,
        sheen: .7, sheenRoughness: .6, sheenColor: new Color(0xfff1d8), emissive: new Color(0x2b2118), emissiveIntensity: .22 });
  var rimMat = new MeshStandardMaterial({ color: 0xcfae7a, metalness: .55, roughness: .5, side: DoubleSide });
  var pod = new MeshStandardMaterial({ color: 0xd6c48e, roughness: .7, metalness: 0 });
  var gold = new MeshStandardMaterial({ color: 0xe2cc98, roughness: .65, metalness: .15 });
  var gtex = glowTex(), shTex = shadowTex();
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
    var rec = new Mesh(new SphereGeometry(.11, 24, 16), pod); geos.push(rec.geometry); rec.scale.set(1, .5, 1); rec.position.y = .03; g.add(rec);
    var bd = { material: { emissiveIntensity: 0 } };
    var sh = new Sprite(new SpriteMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0 })); sh.position.y = .05; sh.renderOrder = -1; g.add(sh);
    var sp = new Sprite(new SpriteMaterial({ map: gtex, transparent: true, depthWrite: false, opacity: 0 }));
    sp.position.y = .14; g.add(sp);
    /* estambres: filamentos dorados finos, aparecen con la apertura */
    var ns = Math.min(18, 6 + (f.n || 12)), sg = new CylinderGeometry(.002, .007, 1, 5); geos.push(sg);
    var st = new InstancedMesh(sg, gold, ns); st.frustumCulled = false; g.add(st);
    return { g: g, rows: rows, rec: rec, bd: bd, sp: sp, sh: sh, st: st, ns: ns, e: 0, dir: i % 2 ? -1 : 1 };
  });
  var axisGeo = new CylinderGeometry(.0035, .0035, 1, 6); geos.push(axisGeo);
  var axis = new Mesh(axisGeo, new MeshBasicMaterial({ color: 0xcfae7a, transparent: true, opacity: .32 })); scene.add(axis);

  var dustN = mobile ? 26 : 60, dp = new Float32Array(dustN * 3);
  for (var d = 0; d < dustN; d++) {
    var a = Math.random() * TAU, rr = 1.2 + Math.random() * 4.5;
    dp[d * 3] = Math.cos(a) * rr; dp[d * 3 + 1] = -2 + Math.random() * 11; dp[d * 3 + 2] = Math.sin(a) * rr;
  }
  var dg = new BufferGeometry(); dg.setAttribute('position', new Float32BufferAttribute(dp, 3)); geos.push(dg);
  var dust = new Points(dg, new PointsMaterial({ map: gtex, color: 0xd9b67a, size: .07, transparent: true, opacity: .28,
    depthWrite: false, sizeAttenuation: true }));
  scene.add(dust);

  /* recorrido de camara en unidades de indice de flor (y se multiplica por la separacion) */
  var f = 1, R = 5.3, ck = [], tk = [];
  function buildPath() {
    ck = [new Vector3(2.6 * f, .1, 7.4 * f)]; tk = [new Vector3(0, .55, 0)];
    for (var i = 0; i < 7; i++) {
      var an = .5 + i * .85, rad = R * f * (i === 5 ? .95 : 1);
      ck.push(new Vector3(Math.sin(an) * rad, i + 1.5, Math.cos(an) * rad)); tk.push(new Vector3(0, i + .2, 0));
    }
    ck.push(new Vector3(5.5, 3.6, 19)); tk.push(new Vector3(0, 3.6, 0));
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
    var asp = W / H; camera.aspect = asp; f = Math.max(1, (6 / asp) / R); /* distancia minima para que la flor mayor (radio 1,65) quepa con margen para WhatsApp */
    camera.setViewOffset(W, H, W < 700 ? .06 * W : 0, -.02 * H, W, H); /* baja bajo la navegacion y, en movil, deja libre la columna de WhatsApp */ /* baja la composicion bajo la navegacion */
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
      var a = j / fl.ns * TAU * 2.4 + gyaw, rad = .04 + (j % 3) * .035, h = (.1 + (j % 4) * .035) * fl.e;
      q.setFromAxisAngle(YA, a); v.set(rad, .08 + h / 2, 0).applyQuaternion(q);
      q2.setFromAxisAngle(ZA, -.5 * fl.e * (1 + (j % 3) * .3)); q.multiply(q2);
      sc.set(1, Math.max(.001, h), 1); mat.compose(v, q, sc); fl.st.setMatrixAt(j, mat);
    }
    fl.st.instanceMatrix.needsUpdate = true;
  }

  if (FIX) window.__xd = { flowers: flowers, axis: axis, dust: dust }; /* solo grabacion */
  var acc = 0, nacc = 0, bad = 0, idle = 0, dead = false;
  var target = 0, cur = 0, visible = false, raf = 0, last = 0, t0 = performance.now(), lost = false;
  function prog() {
    var r = sec.getBoundingClientRect(), vh = window.innerHeight;
    return clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
  }
  function frame(now) {
    raf = 0; if (!visible || lost || dead) return;
    var raw = (now - last) || 16; last = now;
    var dt = Math.min(.1, raw / 1000);
    /* calidad adaptativa: si el dispositivo no llega a unos 35 fps, baja la resolucion; si aun asi va mal, vuelve a la imagen fija */
    if (!FIX && raw < 400) {
      acc += raw; nacc++;
      if (nacc >= 40) {
        var avg = acc / nacc; acc = 0; nacc = 0;
        if (avg > 28) {
          if (maxDpr > .75) { maxDpr = Math.max(.7, maxDpr * .75); resize(); }
          else if (avg > 45 && ++bad >= 4) { teardown(); onFail(); return; } /* solo por debajo de ~22 fps sostenidos; entre 22 y 36 fps se sigue en 3D con la resolucion mas baja */
          else if (avg <= 45) bad = 0;
        } else bad = 0;
      }
    }
    target = prog(); cur += (target - cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(target - cur) < 1e-4) cur = target; if (FIX) cur = target;
    if (cur === target) { idle++; if (idle > 120 && (idle % 3)) { raf = requestAnimationFrame(frame); return; } } else idle = 0; /* en reposo baja a ~20 fps para ahorrar bateria */
    var t = (now - t0) / 1000, p = Math.min(cur / .82, 1); /* el ultimo 18 % del scroll mantiene el plano completo de las siete flores */
    for (var i = 0; i < 7; i++) {
      var c = (i + 1) / 8; flowers[i].e = ss(c - .095, c + .03, p);
    }
    var S = 2.2 - 1.05 * ss(.84, .985, p);
    for (i = 0; i < 7; i++) {
      var fl = flowers[i]; fl.g.position.y = i * S;
      layout(fl, i, t, fl.dir * (p * 1.4 + t * .05) + i * .5);
      fl.sp.material.opacity = .05 + .3 * fl.e; var gs = 1.0 + 1.6 * fl.e; fl.sh.material.opacity = .42 * fl.e; var hs = 2.6 + 1.6 * fl.e; fl.sh.scale.set(hs, hs * .8, 1); fl.sp.scale.set(gs, gs, 1);
    }
    axis.position.y = 3 * S; axis.scale.y = 6 * S + 4;
    var cp = camCurve.getPoint(p), tp = tgtCurve.getPoint(p);
    camera.position.set(cp.x, cp.y * S, cp.z); camera.lookAt(tp.x, tp.y * S, tp.z);
    var act = clamp(p * 8 - 1, 0, 6); warm.position.set(0, act * S + 1.1, 0); warm.intensity = 2.2 + 1.6 * (1 - ss(.85, 1, p));
    dust.rotation.y = t * .02 + p * .6; dust.position.y = Math.sin(t * .15) * .2;
    caption(p < .06 || p > .84 ? -1 : clamp(Math.round(p * 8 - 1), 0, 6));
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  var io = new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }, { rootMargin: '10% 0px' });
  io.observe(sec);
  function onLost(e) { e.preventDefault(); lost = true; teardown(); onFail(); }
  canvas.addEventListener('webglcontextlost', onLost);
  /* libera todo una sola vez; se puede llamar varias veces (fotograma lento, contexto perdido, cargador) */
  function teardown() {
    if (dead) return; dead = true;
    cancelAnimationFrame(raf); raf = 0;
    canvas.removeEventListener('webglcontextlost', onLost);
    io.disconnect(); ro.disconnect(); cap.remove();
    geos.forEach(function (g) { g.dispose(); });
    [petalMat, rimMat, pod, gold, axis.material, dust.material].forEach(function (m) { m.dispose(); });
    flowers.forEach(function (fl) {
      fl.sp.material.dispose(); fl.sh.material.dispose(); fl.st.dispose();
      fl.rows.forEach(function (r) { r.mesh.dispose(); r.m.dispose(); });
    });
    gtex.dispose(); shTex.dispose();
    if (scene.environment) scene.environment.dispose(); scene.environment = null; pm.dispose();
    renderer.dispose(); if (!lost) renderer.forceContextLoss(); canvas.remove();
  }
  sec.classList.add('xd3-on');
  return { teardown: teardown };
}
