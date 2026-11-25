/* Scène 3D commune aux démos du labo (Three.js) : rendu, lumière, ombres, caméra qui part du dessus,
   bascule puis se balance lentement, rotation en glissant, étiquettes HTML qui suivent les objets.
   Lève une erreur si le navigateur n'a pas WebGL : la page garde alors ses graphiques à plat. */
window.scene3D = function (boite, options) {
  const o = Object.assign({vise: [0, 20, 0], dist: 1200, largeur: 1500, elevation: [86, 56], azimut: -.18, calme: false}, options);
  if (!window.THREE || !document.createElement('canvas').getContext('webgl')) throw new Error('pas de WebGL');
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const canvas = document.createElement('canvas'); boite.prepend(canvas);
  const R = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 10, 6000);
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x0c1310, .42));
  const soleil = new THREE.DirectionalLight(0xfff0dc, .72); soleil.position.set(-380, 620, 300); soleil.castShadow = true;
  Object.assign(soleil.shadow.camera, {left: -520, right: 520, top: 520, bottom: -520, near: 100, far: 1900}); soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.bias = -.0005;
  scene.add(soleil);
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({opacity: +css('--ombre') || .5}));
  sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);

  const S = {scene, cam, css, calme: o.calme, souris: null, tire: null, surImage: [], etiquettes: [], t0: performance.now()};
  // Étiquette suivie. ancre : 'haut' (centrée au-dessus), 'cote' (à gauche), 'droite', 'bas' (centrée dessous).
  S.etiquette = (html, pos, ancre = 'haut', cls = '') => { const el = document.createElement('div'); el.className = 'etq ' + cls; el.innerHTML = `<span>${html}</span>`;
    boite.append(el); const e = {el, pos, ancre}; S.etiquettes.push(e); return e; };
  S.montreEtiquettes = delai => setTimeout(() => S.etiquettes.forEach(e => e.el.classList.add('vu')), o.calme ? 0 : delai);
  const ray = new THREE.Raycaster();
  S.pointe = objets => { if (!S.souris || S.tire) return null;
    ray.setFromCamera({x: S.souris.x / boite.clientWidth * 2 - 1, y: -(S.souris.y / boite.clientHeight) * 2 + 1}, cam);
    return ray.intersectObjects(objets, false)[0] || null; };

  let az = 0, visible = true;
  const vise = new THREE.Vector3(...o.vise), v = new THREE.Vector3();
  const doux = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  function taille() { const w = boite.clientWidth, h = boite.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(taille).observe(boite); taille();
  new IntersectionObserver(en => visible = en[0].isIntersecting).observe(boite);
  boite.addEventListener('pointerdown', ev => { S.tire = {x: ev.clientX, az}; boite.classList.add('tire'); });
  addEventListener('pointerup', () => { S.tire = null; boite.classList.remove('tire'); });
  boite.addEventListener('pointermove', ev => { const r = boite.getBoundingClientRect(); S.souris = {x: ev.clientX - r.left, y: ev.clientY - r.top};
    if (S.tire) az = Math.max(-.9, Math.min(.9, S.tire.az - (ev.clientX - S.tire.x) * .005)); });
  boite.addEventListener('pointerleave', () => { S.souris = null; });

  (function image(t) {
    requestAnimationFrame(image);
    if (!visible || document.hidden) return;
    const dt = t - S.t0, k = o.calme ? 1 : doux(Math.min(1, dt / 2200));
    const el = (o.elevation[0] + (o.elevation[1] - o.elevation[0]) * k) * Math.PI / 180;
    const a = az + (o.calme ? o.azimut : Math.sin(dt / 7000) * .16 * k + (o.azimut + .08) * k);
    const dist = Math.max(o.dist, o.largeur / cam.aspect) * (1.06 - .06 * k);
    cam.position.set(vise.x + dist * Math.sin(a) * Math.cos(el), vise.y + dist * Math.sin(el), vise.z + dist * Math.cos(a) * Math.cos(el)); cam.lookAt(vise);
    for (const f of S.surImage) f(dt, k);
    const w = boite.clientWidth, h = boite.clientHeight;
    for (const e of S.etiquettes) { v.copy(e.pos).project(cam); const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      e.el.style.transform = `translate(${x}px,${y}px) ` + ({haut: 'translate(-50%,-115%)', bas: 'translate(-50%,20%)', cote: 'translate(-108%,-50%)', droite: 'translate(12px,-50%)'}[e.ancre]); }
    R.render(scene, cam);
  })(S.t0);
  return S;
};
