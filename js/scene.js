/* =============================================================
   3D WALLPAPER: a living energy core, orbit rings, a starfield
   and a synthwave grid. Exposes window.Scene3D for the OS.
   ============================================================= */
(function () {
  const canvas = document.getElementById("bg3d");
  const noop = () => {};
  window.Scene3D = { flyIn: noop, pulse: noop, hype: noop, setPaused: noop };
  if (!window.THREE || !canvas) {
    document.body.classList.add("no-webgl");
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    document.body.classList.add("no-webgl");
    return;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04050d, 0.028);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
  camera.position.set(0, 2, 60);

  const CYAN = new THREE.Color("#67e8f9");
  const VIOLET = new THREE.Color("#a78bfa");
  const PINK = new THREE.Color("#f472b6");

  /* ---------- Energy core (shader-displaced sphere) ---------- */
  const world = new THREE.Group();
  scene.add(world);
  const core = new THREE.Group();
  world.add(core);

  const blobMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uAmp: { value: 0.38 },
      uA: { value: CYAN.clone() },
      uB: { value: PINK.clone() },
    },
    vertexShader: `
      uniform float uTime; uniform float uAmp;
      varying vec3 vN; varying vec3 vV; varying float vD;
      void main(){
        vec3 p = position;
        float d = sin(p.x*1.7 + uTime*1.3) * sin(p.y*1.9 + uTime*0.9) * sin(p.z*1.5 + uTime*1.1);
        d += 0.5 * sin(p.y*3.1 - uTime*1.7) * sin(p.x*2.7 + uTime*0.6);
        p += normal * d * uAmp;
        vD = d;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uA; uniform vec3 uB;
      varying vec3 vN; varying vec3 vV; varying float vD;
      void main(){
        float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4);
        vec3 c = mix(uA, uB, clamp(vD*0.6 + 0.5, 0.0, 1.0));
        gl_FragColor = vec4(c * (0.12 + f * 1.5), 0.35 + f * 0.6);
      }`,
  });
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(2.5, 32), blobMat);
  core.add(blob);

  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(4.1, 1)),
    new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending })
  );
  core.add(shell);

  const outer = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(5.6, 0)),
    new THREE.LineBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending })
  );
  core.add(outer);

  // vertex "nodes" on the shell
  const nodeGeo = new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(new THREE.IcosahedronGeometry(4.1, 1).attributes.position.array, 3)
  );
  const nodes = new THREE.Points(
    nodeGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
  );
  core.add(nodes);

  /* ---------- Orbit rings with satellites ---------- */
  const rings = [];
  [
    { r: 7.2, tilt: [1.2, 0.3], color: CYAN, speed: 0.35 },
    { r: 9.0, tilt: [1.75, -0.5], color: VIOLET, speed: -0.22 },
    { r: 11.2, tilt: [1.4, 0.9], color: PINK, speed: 0.14 },
  ].forEach((cfg) => {
    const g = new THREE.Group();
    g.rotation.set(cfg.tilt[0], cfg.tilt[1], 0);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(cfg.r, 0.015, 8, 220),
      new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending })
    );
    g.add(ring);
    const sat = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 16),
      new THREE.MeshBasicMaterial({ color: cfg.color })
    );
    sat.position.x = cfg.r;
    const holder = new THREE.Group();
    holder.add(sat);
    g.add(holder);
    core.add(g);
    rings.push({ holder, speed: cfg.speed });
  });

  /* ---------- Starfield ---------- */
  const STARS = window.innerWidth < 760 ? 1400 : 2600;
  const pos = new Float32Array(STARS * 3);
  const col = new Float32Array(STARS * 3);
  const palette = [CYAN, VIOLET, PINK, new THREE.Color("#ffffff")];
  for (let i = 0; i < STARS; i++) {
    const r = 18 + Math.random() * 90;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph);
    const c = palette[(Math.random() * palette.length) | 0];
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  scene.add(stars);

  /* ---------- Synthwave grid floor ---------- */
  const grid = new THREE.GridHelper(240, 80, 0x7c3aed, 0x1e1b4b);
  grid.position.y = -9;
  grid.material.transparent = true;
  grid.material.opacity = 0.5;
  scene.add(grid);

  /* ---------- State ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let camZ = 60, camTarget = 60;
  let boost = 0;           // short "pulse" when windows open
  let hype = 0;            // party mode from the terminal
  let paused = false;
  let coreX = 0;

  function layout() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Wide screens: core sits to the right of the hero text.
    coreX = w > 1100 ? 6.5 : w > 760 ? 4 : 0;
    const scale = w < 760 ? 0.72 : 1;
    core.scale.setScalar(scale);
  }
  layout();
  window.addEventListener("resize", layout);

  window.addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    document.documentElement.style.setProperty("--mx", pointer.tx.toFixed(3));
    document.documentElement.style.setProperty("--my", pointer.ty.toFixed(3));
  });

  const clock = new THREE.Clock();
  let t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (paused || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const speed = reduced ? 0.25 : 1;
    t += dt * speed * (1 + hype * 2.5);

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    boost *= 0.94;
    hype *= 0.992;

    blobMat.uniforms.uTime.value = t;
    blobMat.uniforms.uAmp.value = 0.38 + boost * 0.5 + hype * 0.6;
    const hue = (t * 0.03) % 1;
    blobMat.uniforms.uA.value.copy(CYAN).lerp(VIOLET, (Math.sin(t * 0.4) + 1) / 2);
    blobMat.uniforms.uB.value.copy(PINK).offsetHSL(hype * hue, 0, 0);

    core.position.x += (coreX - core.position.x) * 0.05;
    core.position.y = Math.sin(t * 0.6) * 0.35;
    core.rotation.y = t * 0.12 + pointer.x * 0.5;
    core.rotation.x = pointer.y * 0.3;
    shell.rotation.y = -t * 0.25;
    shell.rotation.z = t * 0.1;
    nodes.rotation.copy(shell.rotation);
    outer.rotation.x = t * 0.08;
    outer.rotation.y = t * 0.15;
    const s = 1 + boost * 0.12 + Math.sin(t * 2) * 0.01;
    blob.scale.setScalar(s);
    rings.forEach((r) => (r.holder.rotation.z = t * r.speed * 3));

    stars.rotation.y = t * 0.01;
    grid.position.z = (t * 3) % 3;

    camZ += (camTarget - camZ) * 0.035;
    camera.position.x += (pointer.x * 2.2 - camera.position.x) * 0.04;
    camera.position.y += (1.2 - pointer.y * 1.4 - camera.position.y) * 0.04;
    camera.position.z = camZ;
    camera.lookAt(core.position.x * 0.35, 0, 0);

    renderer.render(scene, camera);
  }
  frame();

  window.Scene3D = {
    flyIn() { camTarget = window.innerWidth < 760 ? 30 : 22; },
    pulse() { boost = 1; },
    hype() { hype = 1; boost = 1; },
    setPaused(v) { paused = v; if (!v) clock.getDelta(); },
  };
})();
