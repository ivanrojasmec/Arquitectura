import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { SceneStageInfo } from './ResidentialScene';

interface BuildingVectorSceneProps {
  isFocused: boolean;
  isPaused: boolean;
  manualStage: number | null;
  onStageChange?: (info: SceneStageInfo) => void;
}

const MODES = [
  { label: '01 · Vista Lateral', sublabel: 'Alzado arquitectónico y niveles de edificio' },
  { label: '02 · Esqueleto Vectorial', sublabel: 'Estructura, columnas, losas y núcleo vertical' },
  { label: '03 · Acometidas y Tuberías', sublabel: 'Hidrosanitaria, eléctrica, HVAC y flujos' },
  { label: '04 · Accesos y Circulación', sublabel: 'Acceso peatonal, vehicular, elevador y escaleras' },
];

export function BuildingVectorScene({
  isFocused,
  isPaused,
  manualStage,
  onStageChange,
}: BuildingVectorSceneProps) {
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
    scene.background = new THREE.Color('#0c1014');
    scene.fog = new THREE.FogExp2('#0c1014', 0.022);

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120
    );
    camera.position.set(14, 7.5, 4);
    camera.lookAt(0, 4.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    // Subtle lights for facade mode
    scene.add(new THREE.AmbientLight('#b8cde0', 0.7));
    const keyLight = new THREE.DirectionalLight('#ffffff', 1.2);
    keyLight.position.set(12, 18, 10);
    scene.add(keyLight);

    // Blueprint ground grid
    const grid = new THREE.GridHelper(20, 20, '#243547', '#141e28');
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);

    const FLOORS = 7;
    const FLOOR_H = 1.35;
    const B_W = 5.4;
    const B_D = 4.2;

    // 1. ARCHITECTURAL FACADE SHELL (fades out when in pure vector mode)
    const facadeGroup = new THREE.Group();
    const facadeGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#5b84a6',
      transparent: true,
      opacity: 0.28,
      roughness: 0.15,
      metalness: 0.2,
      depthWrite: false,
    });
    const facadeSlabMat = new THREE.MeshStandardMaterial({
      color: '#d4d9de',
      transparent: true,
      opacity: 0.85,
      roughness: 0.7,
    });

    for (let i = 0; i <= FLOORS; i++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(B_W, 0.14, B_D), facadeSlabMat);
      slab.position.y = i * FLOOR_H + 0.07;
      facadeGroup.add(slab);
    }

    const shellMesh = new THREE.Mesh(
      new THREE.BoxGeometry(B_W - 0.12, FLOORS * FLOOR_H, B_D - 0.12),
      facadeGlassMat
    );
    shellMesh.position.y = (FLOORS * FLOOR_H) / 2;
    facadeGroup.add(shellMesh);
    root.add(facadeGroup);

    // 2. PURE VECTOR SKELETON (Esqueleto estructural: columnas, vigas, retícula de losas)
    const skeletonGroup = new THREE.Group();
    const wireMat = new THREE.LineBasicMaterial({
      color: '#d8e6f2',
      transparent: true,
      opacity: 0.72,
    });
    const subWireMat = new THREE.LineBasicMaterial({
      color: '#52708a',
      transparent: true,
      opacity: 0.42,
    });

    for (let i = 0; i <= FLOORS; i++) {
      const y = i * FLOOR_H + 0.07;
      const slabEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(B_W, 0.12, B_D));
      const slabWire = new THREE.LineSegments(slabEdges, wireMat);
      slabWire.position.y = y;
      skeletonGroup.add(slabWire);

      // Internal beam grid lines
      const pts: THREE.Vector3[] = [];
      for (const x of [-B_W / 6, B_W / 6]) {
        pts.push(new THREE.Vector3(x, y, -B_D / 2), new THREE.Vector3(x, y, B_D / 2));
      }
      pts.push(new THREE.Vector3(-B_W / 2, y, 0), new THREE.Vector3(B_W / 2, y, 0));
      const beamGrid = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), subWireMat);
      skeletonGroup.add(beamGrid);
    }

    // Vertical structural columns
    const colXs = [-B_W / 2 + 0.12, -B_W / 6, B_W / 6, B_W / 2 - 0.12];
    const colZs = [-B_D / 2 + 0.12, 0, B_D / 2 - 0.12];
    const totalH = FLOORS * FLOOR_H;
    colXs.forEach((cx) => {
      colZs.forEach((cz) => {
        const colEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.18, totalH, 0.18));
        const colLine = new THREE.LineSegments(colEdges, wireMat);
        colLine.position.set(cx, totalH / 2, cz);
        skeletonGroup.add(colLine);
      });
    });

    // Sub-level foundation & cistern outline below ground
    const basementEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(B_W + 0.4, 1.3, B_D + 0.4));
    const basementWire = new THREE.LineSegments(basementEdges, subWireMat);
    basementWire.position.y = -0.68;
    skeletonGroup.add(basementWire);
    root.add(skeletonGroup);

    // 3. MEP UTILITIES: ACOMETIDAS & TUBERÍAS (Water/Cyan, Electric/Amber, HVAC/Emerald)
    const mepGroup = new THREE.Group();
    const pipeMeshes: THREE.Mesh[] = [];
    const pulseNodes: { mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number; speed: number }[] = [];

    const addPipeSystem = (points: THREE.Vector3[], color: string, radius: number, speed = 0.25) => {
      const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.05);
      const geo = new THREE.TubeGeometry(curve, 64, radius, 8, false);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.75,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mepGroup.add(mesh);
      pipeMeshes.push(mesh);

      // Animated flowing data/fluid pulse bead along the pipe
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 2.1, 10, 10),
        new THREE.MeshBasicMaterial({ color: '#ffffff' })
      );
      mepGroup.add(bead);
      pulseNodes.push({ mesh: bead, curve, offset: Math.random(), speed });
    };

    // Water / Hydrosanitary (Cyan) — street acometida -> cistern -> vertical riser -> floor branches -> roof tank
    addPipeSystem(
      [
        new THREE.Vector3(-5.8, -0.5, 0.8),
        new THREE.Vector3(-2.4, -0.5, 0.8),
        new THREE.Vector3(-1.3, -0.5, -0.7),
        new THREE.Vector3(-1.3, totalH + 0.7, -0.7),
        new THREE.Vector3(-0.4, totalH + 0.7, -0.7),
      ],
      '#38bdf8',
      0.065,
      0.22
    );
    // Rooftop water tank wireframe
    const tank = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.1, 0.8, 0.9)),
      new THREE.LineBasicMaterial({ color: '#38bdf8' })
    );
    tank.position.set(-0.2, totalH + 0.55, -0.7);
    mepGroup.add(tank);

    for (let f = 1; f < FLOORS; f++) {
      const y = f * FLOOR_H + 0.22;
      addPipeSystem(
        [
          new THREE.Vector3(-1.3, y, -0.7),
          new THREE.Vector3(-1.3, y, 1.4),
          new THREE.Vector3(1.9, y, 1.4),
        ],
        '#38bdf8',
        0.036,
        0.35
      );
    }

    // Electrical / Medium Voltage (Amber) — street acometida -> substation -> vertical busway -> floor loops
    addPipeSystem(
      [
        new THREE.Vector3(-5.8, -0.35, -1.2),
        new THREE.Vector3(-2.1, -0.35, -1.2),
        new THREE.Vector3(1.1, -0.35, -1.2),
        new THREE.Vector3(1.1, totalH - 0.3, -1.2),
      ],
      '#f59e0b',
      0.06,
      0.3
    );
    for (let f = 1; f <= FLOORS; f += 2) {
      const y = f * FLOOR_H - 0.15;
      addPipeSystem(
        [
          new THREE.Vector3(1.1, y, -1.2),
          new THREE.Vector3(-2.1, y, -1.2),
          new THREE.Vector3(-2.1, y, 1.5),
        ],
        '#f59e0b',
        0.034,
        0.4
      );
    }

    // HVAC / Ventilation (Emerald) — roof chiller -> vertical shaft -> alternating floor ducts
    addPipeSystem(
      [
        new THREE.Vector3(1.5, totalH + 0.5, 0.6),
        new THREE.Vector3(1.5, 0.6, 0.6),
      ],
      '#34d399',
      0.075,
      0.18
    );
    for (let f = 2; f <= FLOORS; f += 2) {
      const y = f * FLOOR_H - 0.22;
      addPipeSystem(
        [
          new THREE.Vector3(1.5, y, 0.6),
          new THREE.Vector3(-1.8, y, 0.6),
        ],
        '#34d399',
        0.042,
        0.28
      );
    }
    root.add(mepGroup);

    // 4. ACCESSES & VERTICAL CIRCULATION (Terracotta / Coral)
    const accessGroup = new THREE.Group();
    const accessMat = new THREE.MeshStandardMaterial({
      color: '#f97316',
      emissive: '#ea580c',
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.55,
    });
    const accessLineMat = new THREE.LineBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0.95 });

    // Central elevator core
    const elevatorCore = new THREE.Mesh(new THREE.BoxGeometry(1.15, totalH + 0.5, 1.15), accessMat);
    elevatorCore.position.set(0, (totalH + 0.5) / 2, 0);
    const elevatorWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.18, totalH + 0.52, 1.18)),
      accessLineMat
    );
    elevatorWire.position.copy(elevatorCore.position);

    // Moving elevator cab
    const elevatorCab = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.85, 0.95),
      new THREE.MeshBasicMaterial({ color: '#ffedd5', transparent: true, opacity: 0.85 })
    );
    elevatorCab.position.set(0, 1, 0);

    // Pedestrian lobby access arrow/carpet at ground level
    const lobbyAccess = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 3.2), accessMat);
    lobbyAccess.position.set(0, 0.14, 3.1);

    // Vehicular basement ramp on right side
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 3.4), accessMat);
    ramp.position.set(3.4, -0.22, 1.2);
    ramp.rotation.x = 0.28;

    // Emergency exterior/core staircase zigzag line
    const stairPts: THREE.Vector3[] = [];
    for (let f = 0; f < FLOORS; f++) {
      stairPts.push(new THREE.Vector3(-0.9, f * FLOOR_H + 0.1, 0.9));
      stairPts.push(new THREE.Vector3(-0.9, (f + 0.5) * FLOOR_H + 0.1, 1.7));
      stairPts.push(new THREE.Vector3(-0.5, (f + 1) * FLOOR_H + 0.1, 0.9));
    }
    const stairLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(stairPts), accessLineMat);

    accessGroup.add(elevatorCore, elevatorWire, elevatorCab, lobbyAccess, ramp, stairLine);
    root.add(accessGroup);

    // Animation loop
    let animId = 0;
    let clockTime = 0;
    let lastTimestamp = performance.now();
    let lastModeIdx = -1;
    const CYCLE_DURATION = 18;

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

      const modeIdx = Math.min(3, Math.floor(t * 4));
      if (modeIdx !== lastModeIdx || Math.floor(now / 120) % 2 === 0) {
        lastModeIdx = modeIdx;
        onStageChangeRef.current?.({
          index: modeIdx,
          label: MODES[modeIdx].label,
          sublabel: MODES[modeIdx].sublabel,
          progress: t,
        });
      }

      // Smoothly transition layer opacities per mode:
      // 0: Lateral architectural elevation (facade visible, subtle skeleton)
      // 1: Pure Vector Skeleton (facade fades out, skeleton crisp)
      // 2: MEP Acometidas & Tuberías (pipes glow bright, skeleton dimmed)
      // 3: Accesses & Vertical Circulation (access core + ramps + elevator glow)
      const targetFacade = modeIdx === 0 ? 1 : 0.05;
      const targetWire = modeIdx === 1 ? 0.95 : modeIdx === 0 ? 0.45 : 0.35;
      const targetMep = modeIdx === 2 ? 1 : modeIdx === 3 ? 0.35 : 0.12;
      const targetAccess = modeIdx === 3 ? 0.72 : modeIdx === 2 ? 0.25 : 0.12;

      facadeGlassMat.opacity += (targetFacade * 0.32 - facadeGlassMat.opacity) * 0.07;
      facadeSlabMat.opacity += (targetFacade * 0.85 - facadeSlabMat.opacity) * 0.07;
      facadeGroup.visible = facadeSlabMat.opacity > 0.06;

      wireMat.opacity += (targetWire - wireMat.opacity) * 0.08;
      pipeMeshes.forEach((m) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.opacity += (targetMep - mat.opacity) * 0.08;
      });
      accessMat.opacity += (targetAccess - accessMat.opacity) * 0.08;
      accessLineMat.opacity += ((modeIdx === 3 ? 1 : 0.3) - accessLineMat.opacity) * 0.08;

      // Animate fluid/electrical pulses along pipes
      pulseNodes.forEach((node) => {
        const u = ((now * 0.001 * node.speed + node.offset) % 1 + 1) % 1;
        node.curve.getPointAt(u, node.mesh.position);
        node.mesh.visible = targetMep > 0.25;
      });

      // Animate elevator cab up and down
      const elevU = 0.5 + 0.5 * Math.sin(now * 0.0012);
      elevatorCab.position.y = 0.6 + elevU * (totalH - 1.2);

      // Camera smoothly switches from crisp lateral elevation (mode 0) to 3/4 isometric vector inspection
      const targetAngle =
        modeIdx === 0
          ? 0.08 + Math.sin(now * 0.0005) * 0.14 // Lateral view!
          : 0.62 + Math.sin(now * 0.00035) * 0.35;
      const targetRadius = focusedRef.current ? 14.5 : 16.2;
      const targetY = modeIdx === 0 ? 5.2 : 7.6 + Math.sin(now * 0.0003) * 0.9;

      const desiredPos = new THREE.Vector3(
        Math.cos(targetAngle) * targetRadius,
        targetY,
        Math.sin(targetAngle) * targetRadius
      );
      camera.position.lerp(desiredPos, 0.04);
      camera.lookAt(0, 4.5, 0);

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
