/* ============================================================
   HARAKH PATEL PORTFOLIO – MAIN JAVASCRIPT
   Three.js 3D scene · GSAP animations · micro-interactions
   ============================================================ */

'use strict';

/* ── LOADING SCREEN ──────────────────────────────────────────── */
(function () {
  const screen = document.createElement('div');
  screen.id = 'loading-screen';
  screen.innerHTML = `
    <div class="loading-logo">&lt;HP/&gt;</div>
    <div class="loading-bar"><div class="loading-bar-fill"></div></div>
  `;
  document.body.prepend(screen);

  window.addEventListener('load', () => {
    setTimeout(() => {
      screen.classList.add('hidden');
      setTimeout(() => screen.remove(), 700);
      initAll();
    }, 1800);
  });
})();

/* ── INIT ALL ────────────────────────────────────────────────── */
function initAll() {
  initCursor();
  initNavbar();
  initHeroCanvas();
  initTyped();
  initScrollEffects();
  initCounters();
  initParallax();
  initProjectCards();
  initResumeButtons();
}

/* ── CUSTOM CURSOR ───────────────────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursor-trail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    trail.style.left = mx + 'px';
    trail.style.top = my + 'px';
  });

  document.querySelectorAll('a, button, .skill-pill, .project-card, .contact-card, .exp-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover-active');
      trail.classList.add('hover-active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover-active');
      trail.classList.remove('hover-active');
    });
  });
}

/* ── NAVBAR ─────────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });

  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }
}

/* ── HERO THREE.JS CANVAS ────────────────────────────────────── */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 0, 18);

  /* ── Lights ── */
  const ambient = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambient);
  const cyan = new THREE.PointLight(0x22d3ee, 3, 40);
  cyan.position.set(8, 5, 10);
  cyan.castShadow = true;
  scene.add(cyan);
  const orange = new THREE.PointLight(0xfb923c, 2, 30);
  orange.position.set(-8, -4, 8);
  orange.castShadow = true;
  scene.add(orange);
  const blue = new THREE.PointLight(0x3b82f6, 2.5, 35);
  blue.position.set(0, 8, 5);
  blue.castShadow = true;
  scene.add(blue);

  /* ── Floating Engineering Tools ── */
  const shapes = [];

  function addTool(group, x, y, z, scale = 1) {
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    group.position.set(x, y, z);
    group.scale.setScalar(scale);
    group.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.002, // SLOWED DOWN
      rotSpeedY: (Math.random() - 0.5) * 0.003, // SLOWED DOWN
      rotSpeedZ: (Math.random() - 0.5) * 0.001, // SLOWED DOWN
      floatSpeed: 0.1 + Math.random() * 0.15,   // SLOWED DOWN
      floatAmp: 0.2 + Math.random() * 0.4,
      floatOffset: Math.random() * Math.PI * 2,
      originY: y,
    };
    scene.add(group);
    shapes.push(group);
  }

  // Realistic material helpers
  const plasticMat = (color, roughness=0.5) => new THREE.MeshPhysicalMaterial({ color, metalness: 0.1, roughness, clearcoat: 0.4, clearcoatRoughness: 0.2 });
  const screenMat = (color) => new THREE.MeshPhysicalMaterial({ color, metalness: 0.8, roughness: 0.1, clearcoat: 1.0 });

  function buildMultimeter() {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 4.5, 1.0), plasticMat(0x1d4ed8, 0.4));
    group.add(body);
    const face = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.2, 1.05), plasticMat(0x1f2937, 0.7));
    group.add(face);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 1.1), screenMat(0xb4c6a6));
    screen.position.set(0, 1.2, 0); group.add(screen);
    const text = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 1.15), new THREE.MeshStandardMaterial({ color: 0x111827 }));
    text.position.set(0.2, 1.2, 0); group.add(text);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.15, 32), plasticMat(0x1d4ed8, 0.5));
    dial.rotation.x = Math.PI / 2; dial.position.set(0, -0.4, 0); group.add(dial);
    const dialPointer = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 1.2), plasticMat(0x3b82f6));
    dialPointer.position.set(0, -0.1, 0); group.add(dialPointer);
    const portGeo = new THREE.CylinderGeometry(0.15, 0.15, 1.15, 16);
    const p1 = new THREE.Mesh(portGeo, plasticMat(0xef4444)); p1.rotation.x = Math.PI/2; p1.position.set(-0.6, -1.6, 0); group.add(p1);
    const p2 = new THREE.Mesh(portGeo, plasticMat(0x1f2937)); p2.rotation.x = Math.PI/2; p2.position.set(0, -1.6, 0); group.add(p2);
    const p3 = new THREE.Mesh(portGeo, plasticMat(0x1f2937)); p3.rotation.x = Math.PI/2; p3.position.set(0.6, -1.6, 0); group.add(p3);
    const wireGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.0);
    const w1 = new THREE.Mesh(wireGeo, plasticMat(0xef4444)); w1.position.set(-0.6, -2.6, 0.2); w1.rotation.z = Math.PI/6; group.add(w1);
    const w2 = new THREE.Mesh(wireGeo, plasticMat(0x111827)); w2.position.set(0, -2.6, 0.2); w2.rotation.z = -Math.PI/8; group.add(w2);
    return group;
  }

  function buildMicrocontroller() {
    const group = new THREE.Group();
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 5.0), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 }));
    group.add(pcb);
    const padGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 8);
    const padMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 1.0, roughness: 0.1 });
    for(let i=0; i<14; i++) {
      const zPos = -2.0 + i * 0.3;
      const padL = new THREE.Mesh(padGeo, padMat); padL.position.set(-0.8, 0, zPos); padL.rotation.z = Math.PI/2; group.add(padL);
      const padR = new THREE.Mesh(padGeo, padMat); padR.position.set(0.8, 0, zPos); padR.rotation.z = Math.PI/2; group.add(padR);
    }
    const chipMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.6 });
    const mainChip = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.15, 1.3), chipMat);
    mainChip.position.set(0, 0.05, 0.2); group.add(mainChip);
    const chip2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.5), chipMat); chip2.position.set(0.3, 0.05, -1.2); group.add(chip2);
    const chip3 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.4), chipMat); chip3.position.set(-0.3, 0.05, -1.0); group.add(chip3);
    const usb = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.6), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 1.0, roughness: 0.1 }));
    usb.position.set(0, 0.15, -2.4); group.add(usb);
    const sd = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 1.0), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.2 }));
    sd.position.set(0, 0.1, 1.9); group.add(sd);
    return group;
  }

  function buildPLC() {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.5, 4.0, 2.5), plasticMat(0x64748b, 0.6));
    group.add(body);
    const grooveMat = plasticMat(0x334155, 0.8);
    const groove1 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 2.6), grooveMat); groove1.position.y = 0.5; group.add(groove1);
    const groove2 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 2.6), grooveMat); groove2.position.y = -1.0; group.add(groove2);
    const split = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.1, 2.6), grooveMat); split.position.x = -1.2; group.add(split);
    const termArea = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.6, 2.55), plasticMat(0x1e293b)); termArea.position.y = 1.7; group.add(termArea);
    const termAreaBot = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.6, 2.55), plasticMat(0x1e293b)); termAreaBot.position.y = -1.7; group.add(termAreaBot);
    const logo = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.3, 2.55), plasticMat(0x059669)); logo.position.set(-0.8, 1.2, 0); group.add(logo);
    const ledMatOn = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.8 });
    const ledMatOff = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.8 });
    for(let i=0; i<3; i++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 2.6), i===0 ? ledMatOn : ledMatOff);
      led.position.set(-1.4, 0.2 - i*0.15, 0); group.add(led);
    }
    for(let i=0; i<10; i++) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.4, 2.6), plasticMat(0x94a3b8)); pin.position.set(-1.0 + i*0.25, 1.7, 0); group.add(pin);
      const pinB = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.4, 2.6), plasticMat(0x94a3b8)); pinB.position.set(-1.0 + i*0.25, -1.7, 0); group.add(pinB);
    }
    return group;
  }

  function buildOscilloscope() {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.5, 2.0), plasticMat(0xf1f5f9, 0.3));
    group.add(body);
    const handleMat = plasticMat(0x0ea5e9, 0.5);
    const handleTop = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.4, 0.6), handleMat); handleTop.position.set(0, 2.0, 0); group.add(handleTop);
    const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.6), handleMat); handleL.position.set(-1.3, 1.6, 0); group.add(handleL);
    const handleR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.6), handleMat); handleR.position.set(1.3, 1.6, 0); group.add(handleR);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(3.5, 2.5, 2.05), screenMat(0x0f172a)); screen.position.set(-1.0, 0, 0); group.add(screen);
    const waveMat1 = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.5 });
    const waveMat2 = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.5 });
    const waveMat3 = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.5 });
    for(let i=0; i<10; i++) {
      const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 2.1), waveMat1); seg1.position.set(-2.5 + i*0.33, 0.5 + Math.sin(i*0.8)*0.5, 0); group.add(seg1);
      const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 2.1), waveMat2); seg2.position.set(-2.5 + i*0.33, 0.0 + Math.sin(i*0.8 + 2)*0.5, 0); group.add(seg2);
      const seg3 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 2.1), waveMat3); seg3.position.set(-2.5 + i*0.33, -0.5 + Math.sin(i*0.8 + 4)*0.5, 0); group.add(seg3);
    }
    const panelArea = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.0, 2.02), plasticMat(0xe2e8f0)); panelArea.position.set(1.8, 0, 0); group.add(panelArea);
    const knobGeo = new THREE.CylinderGeometry(0.2, 0.2, 2.15, 16);
    const knobMatGrey = plasticMat(0x94a3b8);
    const knobMatBlue = plasticMat(0x38bdf8);
    const knobMatYel = plasticMat(0xfacc15);
    const k1 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 2.1, 16), knobMatGrey); k1.rotation.x = Math.PI/2; k1.position.set(1.5, 0.8, 0); group.add(k1);
    const positions = [[2.2, 0.8, knobMatGrey], [1.3, -0.2, knobMatYel], [1.8, -0.2, knobMatBlue], [2.5, -0.2, knobMatGrey], [1.3, -0.8, knobMatGrey], [1.8, -0.8, knobMatGrey], [2.5, -0.8, knobMatGrey]];
    positions.forEach(p => { const k = new THREE.Mesh(knobGeo, p[2]); k.rotation.x = Math.PI/2; k.position.set(p[0], p[1], 0); group.add(k); });
    const bncGeo = new THREE.CylinderGeometry(0.15, 0.15, 2.15, 16);
    const bncMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.1 });
    const bnc1 = new THREE.Mesh(bncGeo, bncMat); bnc1.rotation.x = Math.PI/2; bnc1.position.set(1.4, -1.4, 0); group.add(bnc1);
    const bnc2 = new THREE.Mesh(bncGeo, bncMat); bnc2.rotation.x = Math.PI/2; bnc2.position.set(2.1, -1.4, 0); group.add(bnc2);
    return group;
  }

  function buildScanner() {
    const group = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.2, 16), plasticMat(0x1f2937, 0.7));
    handle.position.y = -0.5; group.add(handle);
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.4, 0.6), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.8 }));
    head.position.y = 0.2; group.add(head);
    const camGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.65, 16);
    const camMat = screenMat(0x0f172a);
    const cam1 = new THREE.Mesh(camGeo, camMat); cam1.rotation.x = Math.PI/2; cam1.position.set(-0.6, 0.2, 0); group.add(cam1);
    const cam2 = new THREE.Mesh(camGeo, camMat); cam2.rotation.x = Math.PI/2; cam2.position.set(0.6, 0.2, 0); group.add(cam2);
    const proj = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.62, 16), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.6 }));
    proj.rotation.x = Math.PI/2; proj.position.set(0, 0.2, 0); group.add(proj);
    return group;
  }

  // Positioning them strictly on the right side of the screen (positive X values)
  addTool(buildMultimeter(), 6, 4, -4, 0.6);
  addTool(buildMicrocontroller(), 10, -1, -5, 0.8);
  addTool(buildPLC(), 12, -6, -8, 0.8);
  addTool(buildOscilloscope(), 13, 6, -9, 0.6);
  addTool(buildScanner(), 7, -3, -3, 0.9);

  /* ── Wireframe overlays ── */
  function addWireframe(geo, x, y, z, scale = 1) {
    const wfMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const mesh = new THREE.Mesh(geo, wfMat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale * 1.02);
    mesh.userData = {
      rotSpeedX: 0.003,
      rotSpeedY: 0.005,
      rotSpeedZ: 0.002,
      floatSpeed: 0.2,
      floatAmp: 0.2,
      floatOffset: Math.random() * Math.PI * 2,
      originY: y,
    };
    scene.add(mesh);
    shapes.push(mesh);
  }

  addWireframe(new THREE.IcosahedronGeometry(2.5, 1), 0, 0, -8, 1);
  addWireframe(new THREE.OctahedronGeometry(3.5, 0), -4, 2, -10, 1);

  /* ── Particle system (floating dots) ── */
  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  const particleSpeeds = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 8;
    particleSpeeds[i] = 0.1 + Math.random() * 0.4;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x2563eb,
    size: 0.08,
    transparent: true,
    opacity: 0.4,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* ── Mouse parallax ── */
  let mouseX = 0, mouseY = 0;
  let targetX = 0, targetY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  /* ── Animate ── */
  let t = 0;
  function animate() {
    requestAnimationFrame(animate);
    t += 0.01;

    // Smooth camera parallax
    targetX += (mouseX * 2.5 - targetX) * 0.04;
    targetY += (-mouseY * 1.5 - targetY) * 0.04;
    camera.position.x = targetX;
    camera.position.y = targetY;
    camera.lookAt(scene.position);

    // Animate shapes
    shapes.forEach((mesh) => {
      const d = mesh.userData;
      mesh.rotation.x += d.rotSpeedX;
      mesh.rotation.y += d.rotSpeedY;
      if (d.rotSpeedZ !== undefined) mesh.rotation.z += d.rotSpeedZ;
      if (d.originY !== undefined) {
        mesh.position.y = d.originY + Math.sin(t * d.floatSpeed + d.floatOffset) * d.floatAmp;
      }
    });

    // Animate particles — drift upward slowly
    const pos = particles.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3 + 1] += particleSpeeds[i] * 0.008;
      if (pos[i * 3 + 1] > 12) pos[i * 3 + 1] = -12;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    // Animate lights
    cyan.position.x = 8 + Math.sin(t * 0.5) * 3;
    cyan.position.y = 5 + Math.cos(t * 0.4) * 2;
    orange.position.x = -8 + Math.cos(t * 0.3) * 2;
    orange.position.y = -4 + Math.sin(t * 0.6) * 2;

    renderer.render(scene, camera);
  }
  animate();

  /* ── Resize ── */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ── TYPED TEXT ─────────────────────────────────────────────── */
function initTyped() {
  const el = document.getElementById('typed');
  if (!el) return;

  const phrases = [
    'Mechatronics Engineer',
    'Robotics Enthusiast',
    'PLC / SCADA Developer',
    '3D Printing Specialist',
    'Automation Engineer',
    'CAD Designer',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pauseTimer = null;

  function tick() {
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = phrase.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        deleting = true;
        pauseTimer = setTimeout(tick, 2000);
        return;
      }
      pauseTimer = setTimeout(tick, 65);
    } else {
      el.textContent = phrase.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        pauseTimer = setTimeout(tick, 400);
        return;
      }
      pauseTimer = setTimeout(tick, 35);
    }
  }

  tick();
}

/* ── SCROLL ANIMATIONS ───────────────────────────────────────── */
function initScrollEffects() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.aosDelay || 0);
        setTimeout(() => {
          el.classList.add('aos-animate');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ── COUNTERS ────────────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, 0, target, 1500);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));

  function animateCounter(el, start, end, duration) {
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
}

/* ── PARALLAX ────────────────────────────────────────────────── */
function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  const heroGrid = document.querySelector('.hero-grid-overlay');
  if (!heroContent) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
      if (heroGrid) {
        heroGrid.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    }
  }, { passive: true });
}

/* ── PROJECT CARDS – 3D TILT ────────────────────────────────── */
function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* Experience cards tilt */
  document.querySelectorAll('.exp-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── RESUME BUTTONS ─────────────────────────────────────────── */
function initResumeButtons() {
  const resumeBtns = document.querySelectorAll(
    '#nav-resume-btn, #hero-resume-btn, #footer-resume-btn'
  );
  resumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Show a polished toast notification
      showToast('📄 Resume download will be linked here once uploaded!', 'info');
    });
  });
}

/* ── TOAST NOTIFICATION ─────────────────────────────────────── */
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '32px',
    right: '32px',
    background: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(37,99,235,.35)',
    borderRadius: '12px',
    padding: '14px 22px',
    color: '#0f172a',
    fontFamily: 'Outfit, sans-serif',
    fontSize: '0.9rem',
    fontWeight: '500',
    zIndex: '9999',
    backdropFilter: 'blur(16px)',
    boxShadow: '0 8px 32px rgba(15,23,42,.08), 0 0 20px rgba(37,99,235,.05)',
    transform: 'translateY(20px)',
    opacity: '0',
    transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
    maxWidth: '360px',
    lineHeight: '1.5',
  });

  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 350);
  }, 3500);
}

/* ── GSAP HERO INTRO ANIMATION ──────────────────────────────── */
(function gsapHeroIntro() {
  if (typeof gsap === 'undefined') return;

  // Register ScrollTrigger if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Stagger intro for hero elements (runs after loading screen)
  const heroEls = document.querySelectorAll('.hero-badge, .hero-name, .hero-title, .hero-desc, .hero-ctas, .hero-stats, .hero-scroll-hint');

  gsap.set(heroEls, { opacity: 0, y: 40 });

  window.addEventListener('load', () => {
    setTimeout(() => {
      gsap.to(heroEls, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.3,
      });
    }, 1900);
  });
})();

/* ── SMOOTH SECTION HIGHLIGHT ────────────────────────────────── */
(function sectionHighlight() {
  // Add a subtle progress bar at the top
  const bar = document.createElement('div');
  Object.assign(bar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '2px',
    background: 'linear-gradient(90deg, #22d3ee, #3b82f6, #fb923c)',
    width: '0%',
    zIndex: '9999',
    transition: 'width 0.1s linear',
  });
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = Math.min((scrollTop / docHeight) * 100, 100);
    bar.style.width = pct + '%';
  }, { passive: true });
})();
