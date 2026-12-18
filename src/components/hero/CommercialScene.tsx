import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { SceneStageInfo } from './ResidentialScene';

interface CommercialSceneProps {
  isFocused: boolean;
  isPaused: boolean;
  manualStage: number | null;
  onStageChange?: (info: SceneStageInfo) => void;
}

const ZONES = [
  { label: '01 · Área Pública', sublabel: 'Salón de comensales, barra y circulación fluida' },
  { label: '02 · Cocina y Producción', sublabel: 'Islas de acero, campana, extracción y pase' },
  { label: '03 · Área de Sanitarios', sublabel: 'Módulos accesibles, lavabos y ventilación' },
  { label: '04 · Área Privada', sublabel: 'Oficina operativa, almacén y salida de servicio' },
];

export function CommercialScene({
  isFocused,
  isPaused,
  manualStage,
  onStageChange,
}: CommercialSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(isPaused);
  const focusedRef = useRef(isFocused);
  const manualStageRef = useRef(manualStage);
  const onStageChangeRef = useRef(onStageChange);

  pausedRef.current = isPaused;
  focusedRef.current = isFocused;
  manualStageRef.current = manualStage;
  onStageChangeRef.current = onStageChange;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#131618');
    scene.fog = new THREE.FogExp2('#131618', 0.028);

    const camera = new THREE.PerspectiveCamera(
      35,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(10, 11.5, 10.5);
    camera.lookAt(0, 0.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight('#f1ebe0', 0.65));
    const dirLight = new THREE.DirectionalLight('#fff2dd', 1.6);
    dirLight.position.set(8, 16, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight('#8ab3cf', 0.45);
    fillLight.position.set(-10, 8, -8);
    scene.add(fillLight);

    // Architectural grid
    const grid = new THREE.GridHelper(18, 18, '#363c40', '#1f2326');
    grid.position.y = -0.02;
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);

    // Materials
    const wallMat = new THREE.MeshStandardMaterial({ color: '#e6e0d5', roughness: 0.78 });
    const outerWallMat = new THREE.MeshStandardMaterial({ color: '#c4bdb1', roughness: 0.8 });
    const floorMat = new THREE.MeshStandardMaterial({ color: '#2b2d2e', roughness: 0.85 });
    const woodMat = new THREE.MeshStandardMaterial({ color: '#a56e45', roughness: 0.6 });
    const steelMat = new THREE.MeshStandardMaterial({ color: '#b7c0c7', roughness: 0.28, metalness: 0.75 });
    const ceramicMat = new THREE.MeshStandardMaterial({ color: '#d7e3e8', roughness: 0.35 });
    const darkMat = new THREE.MeshStandardMaterial({ color: '#202427', roughness: 0.5, metalness: 0.35 });
    const terracottaMat = new THREE.MeshStandardMaterial({ color: '#b85d3b', roughness: 0.65 });

    // Floor Slab (10 x 7.2)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.24, 7.4), floorMat);
    floor.position.set(0, 0.12, 0);
    floor.receiveShadow = true;
    root.add(floor);

    // Perimeter cutaway walls (back & left full height, front & right low cutaway so interior is visible)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.2, 2.3, 0.2), outerWallMat);
    backWall.position.set(0, 1.39, -3.6);
    backWall.castShadow = true;
    backWall.receiveShadow = true;

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.3, 7.4), outerWallMat);
    leftWall.position.set(-5.0, 1.39, 0);
    leftWall.castShadow = true;

    const frontCutWall = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 0.16), outerWallMat);
    frontCutWall.position.set(-1.5, 0.45, 3.6);

    const rightCutWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 7.4), outerWallMat);
    rightCutWall.position.set(5.0, 0.45, 0);

    // Interior partitions dividing the 4 zones:
    // Public Area: x in [-4.9, 5.0], z in [0.1, 3.5] (front half + right dining)
    // Kitchen: x in [-4.9, 0.4], z in [-3.5, 0.1] (back-left)
    // Restrooms: x in [0.4, 2.8], z in [-3.5, 0.1] (back-mid-right)
    // Private/Admin: x in [2.8, 4.9], z in [-3.5, 0.1] (back-right)
    const kitchenFrontWall = new THREE.Mesh(new THREE.BoxGeometry(5.3, 1.35, 0.16), wallMat);
    kitchenFrontWall.position.set(-2.25, 0.92, 0.1);
    kitchenFrontWall.castShadow = true;

    const kitchenSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.9, 3.6), wallMat);
    kitchenSideWall.position.set(0.4, 1.19, -1.75);
    kitchenSideWall.castShadow = true;

    const bathFrontWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.9, 0.16), wallMat);
    bathFrontWall.position.set(1.6, 1.19, 0.1);
    bathFrontWall.castShadow = true;

    const bathPrivWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.9, 3.6), wallMat);
    bathPrivWall.position.set(2.8, 1.19, -1.75);
    bathPrivWall.castShadow = true;

    const privFrontWall = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.7, 0.16), wallMat);
    privFrontWall.position.set(3.85, 1.09, 0.1);
    privFrontWall.castShadow = true;

    root.add(
      backWall,
      leftWall,
      frontCutWall,
      rightCutWall,
      kitchenFrontWall,
      kitchenSideWall,
      bathFrontWall,
      bathPrivWall,
      privFrontWall
    );

    // Zone floor glow pads + border frames
    const makeZonePad = (w: number, d: number, x: number, z: number, color: string) => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.16,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mat);
      mesh.position.set(x, 0.26, z);
      root.add(mesh);

      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.06, d));
      const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.45 });
      const border = new THREE.LineSegments(edges, lineMat);
      border.position.set(x, 0.28, z);
      root.add(border);
      return { mat, lineMat };
    };

    const zonePads = [
      makeZonePad(9.6, 3.25, 0.05, 1.85, '#c59b5f'),  // 0: Public
      makeZonePad(5.1, 3.4, -2.3, -1.75, '#f59e0b'), // 1: Kitchen
      makeZonePad(2.2, 3.4, 1.6, -1.75, '#38bdf8'),  // 2: Restrooms
      makeZonePad(2.0, 3.4, 3.88, -1.75, '#34d399'), // 3: Private
    ];

    // --- ZONE 0: PUBLIC AREA (Dining tables, service bar, seating) ---
    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.95, 0.65), terracottaMat);
    barCounter.position.set(-2.3, 0.72, 0.65);
    barCounter.castShadow = true;
    root.add(barCounter);

    const barTop = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 0.78), woodMat);
    barTop.position.set(-2.3, 1.22, 0.65);
    root.add(barTop);

    // Bar stools
    for (let i = 0; i < 4; i++) {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.65, 12), darkMat);
      stool.position.set(-3.6 + i * 0.85, 0.56, 1.32);
      root.add(stool);
    }

    // Dining tables + chairs
    const tablePositions = [
      [-3.2, 2.55],
      [-1.0, 2.55],
      [1.3, 2.45],
      [3.4, 2.45],
      [2.4, 1.15],
    ];
    tablePositions.forEach(([tx, tz]) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.07, 0.85), woodMat);
      top.position.set(tx, 0.82, tz);
      top.castShadow = true;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.56, 8), darkMat);
      leg.position.set(tx, 0.52, tz);
      root.add(top, leg);

      const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.55, 0.36), darkMat);
      c1.position.set(tx - 0.75, 0.52, tz);
      const c2 = c1.clone();
      c2.position.set(tx + 0.75, 0.52, tz);
      root.add(c1, c2);
    });

    // --- ZONE 1: KITCHEN (Stainless islands, stoves, exhaust hood, fridges) ---
    const prepIsland = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.85, 0.9), steelMat);
    prepIsland.position.set(-2.2, 0.66, -1.6);
    prepIsland.castShadow = true;
    root.add(prepIsland);

    const stoveLine = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 0.75), steelMat);
    stoveLine.position.set(-2.1, 0.66, -3.05);
    stoveLine.castShadow = true;
    root.add(stoveLine);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 0.85), darkMat);
    hood.position.set(-2.1, 2.05, -3.0);
    root.add(hood);

    const fridge1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.85, 0.8), steelMat);
    fridge1.position.set(-4.35, 1.16, -2.9);
    fridge1.castShadow = true;
    const fridge2 = fridge1.clone();
    fridge2.position.set(-4.35, 1.16, -1.85);
    root.add(fridge1, fridge2);

    // --- ZONE 2: RESTROOMS (Stalls, toilets, vanity sinks) ---
    const stallDivider = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.55, 1.45), ceramicMat);
    stallDivider.position.set(1.6, 1.02, -2.75);
    root.add(stallDivider);

    const toilet1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.62), ceramicMat);
    toilet1.position.set(1.0, 0.48, -3.05);
    const toilet2 = toilet1.clone();
    toilet2.position.set(2.2, 0.48, -3.05);
    root.add(toilet1, toilet2);

    const vanity = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.82, 0.55), ceramicMat);
    vanity.position.set(1.6, 0.65, -0.45);
    root.add(vanity);

    // --- ZONE 3: PRIVATE / ADMIN (Office desk, shelving, lockers) ---
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 0.65), woodMat);
    desk.position.set(3.85, 0.62, -2.8);
    desk.castShadow = true;
    const officeChair = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 0.45), darkMat);
    officeChair.position.set(3.85, 0.62, -2.1);

    const rack = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.65, 1.5), steelMat);
    rack.position.set(4.5, 1.06, -1.1);
    root.add(desk, officeChair, rack);

    // Zone spotlight that moves smoothly to the highlighted zone
    const zoneSpot = new THREE.PointLight('#ffdca8', 2.4, 9);
    zoneSpot.position.set(0, 3.6, 1.8);
    scene.add(zoneSpot);

    const zoneTargets = [
      new THREE.Vector3(0.0, 0.6, 1.8),    // Public
      new THREE.Vector3(-2.3, 0.8, -1.75), // Kitchen
      new THREE.Vector3(1.6, 0.8, -1.75),  // Restrooms
      new THREE.Vector3(3.85, 0.8, -1.75), // Private
    ];

    const camOffsets = [
      new THREE.Vector3(6.8, 8.8, 9.8),
      new THREE.Vector3(-8.5, 8.2, 6.2),
      new THREE.Vector3(4.5, 8.4, 6.8),
      new THREE.Vector3(9.4, 8.0, 5.4),
    ];

    const currentLook = new THREE.Vector3(0, 0.7, 0);
    const desiredCamPos = new THREE.Vector3(9, 10, 10);

    let animId = 0;
    let clockTime = 0;
    let lastTimestamp = performance.now();
    let lastZoneIdx = -1;
    const CYCLE_DURATION = 16;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (!pausedRef.current && manualStageRef.current === null) {
        clockTime += dt;
      }

      let t: number;
      if (manualStageRef.current !== null) {
        t = (manualStageRef.current + 0.5) / 4;
      } else {
        t = (clockTime % CYCLE_DURATION) / CYCLE_DURATION;
      }

      const zoneIdx = Math.min(3, Math.floor(t * 4));
      if (zoneIdx !== lastZoneIdx || Math.floor(now / 120) % 2 === 0) {
        lastZoneIdx = zoneIdx;
        onStageChangeRef.current?.({
          index: zoneIdx,
          label: ZONES[zoneIdx].label,
          sublabel: ZONES[zoneIdx].sublabel,
          progress: t,
        });
      }

      // Highlight active zone floor pad
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);
      zonePads.forEach((pad, idx) => {
        const active = idx === zoneIdx;
        pad.mat.opacity += ((active ? 0.34 + pulse * 0.14 : 0.08) - pad.mat.opacity) * 0.08;
        pad.lineMat.opacity += ((active ? 0.95 : 0.22) - pad.lineMat.opacity) * 0.08;
      });

      // Smooth camera transition toward the active zone
      const target = zoneTargets[zoneIdx];
      const offset = camOffsets[zoneIdx];
      const zoomFactor = focusedRef.current ? 0.88 : 1.04;
      const swayX = Math.sin(now * 0.00045) * 1.1;

      desiredCamPos.set(
        target.x * 0.4 + offset.x * zoomFactor + swayX,
        offset.y * zoomFactor,
        target.z * 0.3 + offset.z * zoomFactor
      );

      camera.position.lerp(desiredCamPos, 0.035);
      currentLook.lerp(target, 0.045);
      camera.lookAt(currentLook);

      zoneSpot.position.lerp(new THREE.Vector3(target.x, 3.8, target.z), 0.06);

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
}
