import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createNodeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.45, 'rgba(255, 255, 255, 0.45)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Interactive WebGL 3D geometric core, orbital rings, and floating data constellation. */
export default function Ambient3DScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0, 7.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Sculptural 3D core group centered behind the hero portrait and typography
    const coreGroup = new THREE.Group();
    const setGroupOffset = () => {
      const isDesktop = window.innerWidth >= 1024;
      coreGroup.position.set(0, isDesktop ? 0.45 : 0.35, -1.2);
      const scale = isDesktop ? 1.08 : 0.85;
      coreGroup.scale.setScalar(scale);
    };
    setGroupOffset();
    scene.add(coreGroup);

    const icoGeom = new THREE.IcosahedronGeometry(1.6, 1);
    const edgesGeom = new THREE.EdgesGeometry(icoGeom);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xe5c687,
      transparent: true,
      opacity: 0.24,
    });
    const coreEdges = new THREE.LineSegments(edgesGeom, edgesMat);
    coreGroup.add(coreEdges);

    const innerGeom = new THREE.OctahedronGeometry(0.95, 0);
    const innerEdgesGeom = new THREE.EdgesGeometry(innerGeom);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.18,
    });
    const innerCore = new THREE.LineSegments(innerEdgesGeom, innerEdgesMat);
    coreGroup.add(innerCore);

    const ringOneGeom = new THREE.TorusGeometry(2.35, 0.008, 8, 96);
    const ringOneMat = new THREE.MeshBasicMaterial({
      color: 0xe5c687,
      transparent: true,
      opacity: 0.22,
    });
    const ringOne = new THREE.Mesh(ringOneGeom, ringOneMat);
    ringOne.rotation.set(Math.PI / 2.6, 0.25, 0);
    coreGroup.add(ringOne);

    const ringTwoGeom = new THREE.TorusGeometry(2.9, 0.006, 8, 96);
    const ringTwoMat = new THREE.MeshBasicMaterial({
      color: 0x71717a,
      transparent: true,
      opacity: 0.2,
    });
    const ringTwo = new THREE.Mesh(ringTwoGeom, ringTwoMat);
    ringTwo.rotation.set(-Math.PI / 3.1, -0.4, 0.2);
    coreGroup.add(ringTwo);

    // Floating 3D particle constellation ("data nodes")
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const gold = new THREE.Color(0xe5c687);
    const silver = new THREE.Color(0xa1a1aa);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 13;
      positions[i3 + 1] = (Math.random() - 0.5) * 8;
      positions[i3 + 2] = (Math.random() - 0.5) * 6 - 1.2;

      const c = i % 4 === 0 ? gold : silver;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeom = new THREE.BufferGeometry();
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const spriteTexture = createNodeTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.11,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 1.4));
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      setGroupOffset();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    if (prefersReduced) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleResize);
        icoGeom.dispose();
        edgesGeom.dispose();
        edgesMat.dispose();
        innerGeom.dispose();
        innerEdgesGeom.dispose();
        innerEdgesMat.dispose();
        ringOneGeom.dispose();
        ringOneMat.dispose();
        ringTwoGeom.dispose();
        ringTwoMat.dispose();
        particlesGeom.dispose();
        particlesMat.dispose();
        spriteTexture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const elapsed = clock.getElapsedTime();

      currentX += (pointerX - currentX) * 0.04;
      currentY += (pointerY - currentY) * 0.04;

      coreEdges.rotation.y = elapsed * 0.14 + currentX * 0.35;
      coreEdges.rotation.x = elapsed * 0.09 - currentY * 0.25;

      innerCore.rotation.y = -elapsed * 0.22;
      innerCore.rotation.z = elapsed * 0.12;

      ringOne.rotation.z = elapsed * 0.1;
      ringTwo.rotation.z = -elapsed * 0.08;

      coreGroup.position.y =
        (window.innerWidth >= 1024 ? 0.45 : 0.35) +
        Math.sin(elapsed * 0.7) * 0.1 -
        scrollFactor * 1.1;

      particles.rotation.y = elapsed * 0.025 + currentX * 0.08;
      particles.rotation.x = -currentY * 0.06 + scrollFactor * 0.18;

      camera.position.x = currentX * 0.28;
      camera.position.y = -currentY * 0.18;
      camera.lookAt(0, 0, -0.5);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      icoGeom.dispose();
      edgesGeom.dispose();
      edgesMat.dispose();
      innerGeom.dispose();
      innerEdgesGeom.dispose();
      innerEdgesMat.dispose();
      ringOneGeom.dispose();
      ringOneMat.dispose();
      ringTwoGeom.dispose();
      ringTwoMat.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-end overflow-hidden pr-12 opacity-40"
      >
        <div className="animate-orbit-spin h-[420px] w-[420px] rounded-full border border-[#e5c687]/25" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      style={{
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.2) 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.2) 100%)',
      }}
    />
  );
}
