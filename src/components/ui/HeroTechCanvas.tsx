import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Lightweight, bespoke 3D geometric technology sculpture for the hero section.
 * Features a composite polyhedral core, concentric orbital rings, and a connected
 * node constellation with calibrated emerald illumination and software-WebGL pacing.
 */

const _targetRot = new THREE.Euler();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function StaticTechFallback() {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl border border-[#1D3029] bg-[#0B1714]"
      data-testid="hero-3d-fallback"
      aria-label="Abstract geometric technology network visual"
    >
      <svg
        viewBox="0 0 360 360"
        className="w-4/5 h-4/5 max-w-[300px] max-h-[300px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="180" cy="180" r="130" stroke="#1D3029" strokeWidth="1" strokeDasharray="4 6" />
        <ellipse cx="180" cy="180" rx="115" ry="44" transform="rotate(-24 180 180)" stroke="#064E3B" strokeWidth="1.5" />
        <ellipse cx="180" cy="180" rx="115" ry="44" transform="rotate(32 180 180)" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.2" />
        <polygon points="180,96 248,138 248,222 180,264 112,222 112,138" stroke="#34D399" strokeWidth="1.5" fill="#064E3B" fillOpacity="0.22" />
        <polygon points="180,126 222,154 222,206 180,234 138,206 138,154" stroke="#A7B5AF" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="180" y1="96" x2="180" y2="264" stroke="#34D399" strokeOpacity="0.28" />
        <line x1="112" y1="138" x2="248" y2="222" stroke="#34D399" strokeOpacity="0.28" />
        <line x1="248" y1="138" x2="112" y2="222" stroke="#34D399" strokeOpacity="0.28" />
        <circle cx="180" cy="96" r="4" fill="#34D399" />
        <circle cx="248" cy="138" r="4" fill="#FFFFFF" />
        <circle cx="248" cy="222" r="3.5" fill="#34D399" />
        <circle cx="180" cy="264" r="4" fill="#34D399" />
        <circle cx="112" cy="222" r="3.5" fill="#FFFFFF" />
        <circle cx="112" cy="138" r="4" fill="#34D399" />
        <circle cx="180" cy="180" r="10" fill="#064E3B" stroke="#34D399" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function HeroTechCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || webglFailed) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 260);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x091411, 1);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x091411);
    scene.fog = new THREE.FogExp2(0x091411, 0.045);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      pmremGenerator.dispose();
    } catch {
      envTarget = null;
    }

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.6);

    // Balanced warm/cool studio lighting
    const hemiLight = new THREE.HemisphereLight(0xa7f3d0, 0x064e3b, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 1.8);
    rimLight.position.set(-4.5, -2.5, -3.5);
    scene.add(rimLight);

    // Composite hero assembly (multiple distinct PBR materials and silhouette layers)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const coreGeo = new THREE.IcosahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a6c52,
      emissive: 0x064e3b,
      emissiveIntensity: 0.45,
      metalness: 0.55,
      roughness: 0.26,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const innerCoreGeo = new THREE.OctahedronGeometry(0.48, 0);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
      metalness: 0.25,
      roughness: 0.3,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    rootGroup.add(innerCoreMesh);

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.42, 0));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.8,
    });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireframe);

    // Precision architectural rings
    const ringOuterGeo = new THREE.TorusGeometry(1.92, 0.028, 14, 96);
    const ringOuterMat = new THREE.MeshStandardMaterial({
      color: 0xd1fae5,
      metalness: 0.65,
      roughness: 0.25,
      emissive: 0x064e3b,
      emissiveIntensity: 0.25,
    });
    const ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
    ringOuter.rotation.x = Math.PI * 0.36;
    ringOuter.rotation.y = Math.PI * 0.16;
    rootGroup.add(ringOuter);

    const ringInnerGeo = new THREE.TorusGeometry(1.6, 0.022, 12, 80);
    const ringInnerMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      metalness: 0.45,
      roughness: 0.3,
      emissive: 0x10b981,
      emissiveIntensity: 0.55,
    });
    const ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
    ringInner.rotation.x = -Math.PI * 0.32;
    ringInner.rotation.z = Math.PI * 0.22;
    rootGroup.add(ringInner);

    // Connected node constellation (InstancedMesh for efficiency)
    const nodePositions: THREE.Vector3[] = [];
    const nodeCount = 24;
    const nodeGeo = new THREE.SphereGeometry(0.068, 10, 10);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x34d399,
      emissiveIntensity: 0.85,
      metalness: 0.1,
      roughness: 0.3,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.78 + (i % 3) * 0.24;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) * 0.86;
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const vec = new THREE.Vector3(x, y, z);
      nodePositions.push(vec);
      dummy.position.copy(vec);
      const s = 0.85 + (i % 4) * 0.14;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);
      tint.setHex(i % 3 === 0 ? 0xffffff : 0x34d399);
      nodesMesh.setColorAt(i, tint);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();
    rootGroup.add(nodesMesh);

    // Connect nearby constellation nodes
    const linkPoints: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.85) {
          linkPoints.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z,
          );
        }
      }
    }
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPoints, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.42,
    });
    const linksMesh = new THREE.LineSegments(linkGeo, linkMat);
    rootGroup.add(linksMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction state (pointer parallax)
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.45;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.35;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 200);
      const h = Math.max(container.clientHeight, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 85);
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
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function renderFrame() {
      if (disposed) return;
      const elapsed = (performance.now() - startTime) * 0.001;

      _targetRot.y = elapsed * 0.22 + pointer.x;
      _targetRot.x = Math.sin(elapsed * 0.35) * 0.14 + pointer.y;

      rootGroup.rotation.y += (_targetRot.y - rootGroup.rotation.y) * 0.08;
      rootGroup.rotation.x += (_targetRot.x - rootGroup.rotation.x) * 0.08;

      innerCoreMesh.rotation.y = -elapsed * 0.55;
      innerCoreMesh.rotation.x = elapsed * 0.3;
      ringOuter.rotation.z = elapsed * 0.14;
      ringInner.rotation.y = -elapsed * 0.2;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    }

    // Initial synchronous draw so frame 1 is immediately populated
    renderer.render(scene, camera);
    if (isSoftwareGl) {
      afterDraw(renderFrame);
    } else {
      frameId = requestAnimationFrame(renderFrame);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      coreGeo.dispose();
      coreMat.dispose();
      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringOuterGeo.dispose();
      ringOuterMat.dispose();
      ringInnerGeo.dispose();
      ringInnerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      linkGeo.dispose();
      linkMat.dispose();
      envTarget?.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, webglFailed]);

  if (reducedMotion || webglFailed) {
    return <StaticTechFallback />;
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="absolute inset-0 w-full h-full rounded-xl overflow-hidden"
      aria-label="Interactive 3D geometric technology structure"
    />
  );
}
