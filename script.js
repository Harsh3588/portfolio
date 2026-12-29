// ==========================================
// 1. THREE.JS 3D BACKGROUND SCENE
// ==========================================
const canvas = document.getElementById('scene');

if (canvas && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 3D Geometric Torus Knot
  const geometry = new THREE.TorusKnotGeometry(7, 2, 100, 16);
  const material = new THREE.MeshBasicMaterial({
    color: 0x58a6ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });
  const torusKnot = new THREE.Mesh(geometry, material);
  torusKnot.position.set(10, 0, -10);
  scene.add(torusKnot);

  // 3D Ambient Dust / Particle Field
  const starGeo = new THREE.BufferGeometry();
  const starCount = 550;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 70;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const starMat = new THREE.PointsMaterial({
    color: 0x8b5cf6,
    size: 0.15,
    transparent: true,
    opacity: 0.6
  });
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  camera.position.z = 20;

  // Mouse Parallax tracking
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.0008;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.0008;
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);

    // Smooth camera inertia
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    camera.position.x = targetX * 10;
    camera.position.y = -targetY * 10;
    camera.lookAt(scene.position);

    // Continuous 3D rotation
    torusKnot.rotation.x += 0.0025;
    torusKnot.rotation.y += 0.0035;
    starField.rotation.y -= 0.0005;

    renderer.render(scene, camera);
  }
  renderLoop();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ==========================================
// 2. 3D CARD TILT EFFECT (Mouse tracking)
// ==========================================
const tiltTargets = document.querySelectorAll('.project, .stack-grid > div, .principle, .cert-card, .exp-card');

tiltTargets.forEach((card) => {
  card.style.transformStyle = 'preserve-3d';
  card.style.transition = 'transform 0.15s ease-out, border-color 0.3s ease';

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 12;
    const rotY = (x / rect.width) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});
