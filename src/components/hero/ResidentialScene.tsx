import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface SceneStageInfo {
  index: number;
  label: string;
  sublabel: string;
  progress: number;
}

interface ResidentialSceneProps {
  isFocused: boolean;
  isPaused: boolean;
  manualStage: number | null;
  onStageChange?: (info: SceneStageInfo) => void;
}

const STAGES = [
  { label: '01 · Excavación', sublabel: 'Trazo, nivelación y excavación de cepas' },
  { label: '02 · Losa y Cimentación', sublabel: 'Zapatas, contratrabes y colado de losa' },
  { label: '03 · Muros y Estructura', sublabel: 'Levantamiento de muros, columnas y entrepiso' },
  { label: '04 · Arreglo y Ventanales', sublabel: 'Canceleria, celosías de madera e iluminación' },
  { label: '05 · Terminación Final', sublabel: 'Acabados, espejo de agua y paisajismo' },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

export function ResidentialScene({
  isFocused,
  isPaused,
  manualStage,
  onStageChange,
}: ResidentialSceneProps) {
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
    scene.background = new THREE.Color('#111416');
    scene.fog = new THREE.FogExp2('#111416', 0.032);

    const camera = new THREE.PerspectiveCamera(
      36,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(11, 8.2, 11.5);
    camera.lookAt(0, 1.4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight('#e8e2d5', 0.65);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#fff4e0', '#2b2f33', 0.55);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight('#ffecd2', 1.85);
    sunLight.position.set(10, 15, 8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 35;
    sunLight.shadow.camera.left = -10;
    sunLight.shadow.camera.right = 10;
    sunLight.shadow.camera.top = 10;
    sunLight.shadow.camera.bottom = -10;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#7aa6c2', 0.5);
    rimLight.position.set(-10, 7, -8);
    scene.add(rimLight);

    const interiorLight = new THREE.PointLight('#ffb86c', 0, 8);
    interiorLight.position.set(0, 1.8, 0.5);
    scene.add(interiorLight);

    const interiorLight2 = new THREE.PointLight('#ffd29d', 0, 7);
    interiorLight2.position.set(-0.8, 4.1, -0.3);
    scene.add(interiorLight2);

    // Root architectural plot
    const root = new THREE.Group();
    scene.add(root);

    // Subtle CAD grid on base
    const grid = new THREE.GridHelper(16, 16, '#3a3f44', '#222629');
    grid.position.y = -0.01;
    root.add(grid);

    // Materials
    const soilMat = new THREE.MeshStandardMaterial({ color: '#3b322a', roughness: 0.95 });
    const plotMat = new THREE.MeshStandardMaterial({ color: '#272a2c', roughness: 0.9 });
    const concreteMat = new THREE.MeshStandardMaterial({ color: '#cfc9be', roughness: 0.78 });
    const darkConcreteMat = new THREE.MeshStandardMaterial({ color: '#8f8a81', roughness: 0.82 });
    const plasterMat = new THREE.MeshStandardMaterial({ color: '#ebe6dc', roughness: 0.72 });
    const woodMat = new THREE.MeshStandardMaterial({ color: '#9c6644', roughness: 0.65 });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: '#1e2226', roughness: 0.4, metalness: 0.6 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#9ec5d8',
      transparent: true,
      opacity: 0.42,
      roughness: 0.12,
      metalness: 0.1,
    });
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: '#2c6e8a',
      roughness: 0.1,
      metalness: 0.15,
      transparent: true,
      opacity: 0.85,
    });
    const grassMat = new THREE.MeshStandardMaterial({ color: '#3f5a42', roughness: 0.92 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: '#4d6b47', roughness: 0.85 });
    const stakeMat = new THREE.MeshStandardMaterial({ color: '#c59b5f', emissive: '#593d16', emissiveIntensity: 0.4 });

    // Base terrain surround (4 perimeter pieces forming an excavation pit in center)
    const groundGroup = new THREE.Group();
    const borderGeoNS = new THREE.BoxGeometry(10, 0.5, 2.2);
    const northG = new THREE.Mesh(borderGeoNS, plotMat);
    northG.position.set(0, -0.25, -3.9);
    northG.receiveShadow = true;
    const southG = new THREE.Mesh(borderGeoNS, plotMat);
    southG.position.set(0, -0.25, 3.9);
    southG.receiveShadow = true;

    const borderGeoEW = new THREE.BoxGeometry(2.0, 0.5, 5.6);
    const westG = new THREE.Mesh(borderGeoEW, plotMat);
    westG.position.set(-4.0, -0.25, 0);
    westG.receiveShadow = true;
    const eastG = new THREE.Mesh(borderGeoEW, plotMat);
    eastG.position.set(4.0, -0.25, 0);
    eastG.receiveShadow = true;
    groundGroup.add(northG, southG, westG, eastG);
    root.add(groundGroup);

    // STAGE 1: Excavation pit & survey markers
    const excavationGroup = new THREE.Group();
    const pitFloor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.2, 5.8), soilMat);
    pitFloor.position.set(0, -0.85, 0);
    pitFloor.receiveShadow = true;
    excavationGroup.add(pitFloor);

    // Excavated dirt cover that lowers to reveal the pit
    const dirtBlock = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.78, 5.6), soilMat);
    dirtBlock.position.set(0, -0.4, 0);
    excavationGroup.add(dirtBlock);

    // Survey stakes + neon blueprint perimeter lines
    const stakeCoords = [
      [-3.1, -2.9],
      [3.1, -2.9],
      [3.1, 2.9],
      [-3.1, 2.9],
    ];
    stakeCoords.forEach(([x, z]) => {
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 8), stakeMat);
      stake.position.set(x, 0.3, z);
      excavationGroup.add(stake);
    });
    const perimPoints = stakeCoords.map(([x, z]) => new THREE.Vector3(x, 0.45, z));
    perimPoints.push(perimPoints[0].clone());
    const perimLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(perimPoints),
      new THREE.LineBasicMaterial({ color: '#c59b5f', transparent: true, opacity: 0.75 })
    );
    excavationGroup.add(perimLine);
    root.add(excavationGroup);

    // STAGE 2: Foundation & Ground Slab (Losa)
    const foundationGroup = new THREE.Group();
    const footings: THREE.Mesh[] = [];
    const footingPositions = [
      [-2.3, -2.0], [0, -2.0], [2.3, -2.0],
      [-2.3, 0], [2.3, 0],
      [-2.3, 2.0], [0, 2.0], [2.3, 2.0],
    ];
    footingPositions.forEach(([x, z]) => {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.75), darkConcreteMat);
      f.position.set(x, -0.48, z);
      f.castShadow = true;
      f.receiveShadow = true;
      footings.push(f);
      foundationGroup.add(f);
    });

    const groundSlab = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.32, 5.5), concreteMat);
    groundSlab.position.set(0, 0.16, 0);
    groundSlab.castShadow = true;
    groundSlab.receiveShadow = true;
    foundationGroup.add(groundSlab);
    root.add(foundationGroup);

    // STAGE 3: Walls, Columns & Second Floor Slab (Muros y Losa Entrepiso)
    const structureGroup = new THREE.Group();

    // Ground floor walls
    const gfBackWall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.4, 0.24), plasterMat);
    gfBackWall.position.set(0, 1.52, -2.35);
    gfBackWall.castShadow = true;
    gfBackWall.receiveShadow = true;

    const gfLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.4, 4.7), concreteMat);
    gfLeftWall.position.set(-2.68, 1.52, -0.1);
    gfLeftWall.castShadow = true;
    gfLeftWall.receiveShadow = true;

    const gfRightPartial = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.4, 2.2), concreteMat);
    gfRightPartial.position.set(2.68, 1.52, -1.35);
    gfRightPartial.castShadow = true;

    const gfInteriorDivider = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.4, 2.5), plasterMat);
    gfInteriorDivider.position.set(-0.35, 1.52, -1.1);
    gfInteriorDivider.castShadow = true;

    // Steel column on front right corner
    const frontCol = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, 0.2), darkMetalMat);
    frontCol.position.set(2.65, 1.52, 2.1);
    frontCol.castShadow = true;

    // Second level cantilevered slab (Losa de entrepiso)
    const midSlab = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.28, 5.2), darkConcreteMat);
    midSlab.position.set(0.15, 2.86, 0.05);
    midSlab.castShadow = true;
    midSlab.receiveShadow = true;

    // Upper volume walls (cantilevered modern bedroom volume)
    const ufBackWall = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.2, 0.24), plasterMat);
    ufBackWall.position.set(-0.6, 4.1, -2.0);
    ufBackWall.castShadow = true;

    const ufLeftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 4.2), plasterMat);
    ufLeftWall.position.set(-2.78, 4.1, 0.0);
    ufLeftWall.castShadow = true;

    const ufRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 4.2), concreteMat);
    ufRightWall.position.set(1.58, 4.1, 0.0);
    ufRightWall.castShadow = true;

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.26, 4.8), concreteMat);
    roofSlab.position.set(-0.6, 5.32, 0.1);
    roofSlab.castShadow = true;
    roofSlab.receiveShadow = true;

    structureGroup.add(
      gfBackWall,
      gfLeftWall,
      gfRightPartial,
      gfInteriorDivider,
      frontCol,
      midSlab,
      ufBackWall,
      ufLeftWall,
      ufRightWall,
      roofSlab
    );
    root.add(structureGroup);

    // STAGE 4: Glazing, Wood Louvers, Pergola & Interior Warmth
    const finishesGroup = new THREE.Group();

    const gfFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(5.1, 2.35, 0.06), glassMat);
    gfFrontGlass.position.set(0.0, 1.5, 2.08);

    const gfRightGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.35, 2.3), glassMat);
    gfRightGlass.position.set(2.65, 1.5, 0.9);

    const ufFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(4.1, 2.15, 0.06), glassMat);
    ufFrontGlass.position.set(-0.6, 4.1, 2.02);

    // Dark window mullions
    for (let i = -2; i <= 2; i++) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.35, 0.09), darkMetalMat);
      mullion.position.set(i * 1.25, 1.5, 2.1);
      finishesGroup.add(mullion);
    }

    // Warm wood louvers on upper facade
    for (let i = 0; i < 8; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.15, 0.22), woodMat);
      louver.position.set(0.15 + i * 0.2, 4.1, 2.16);
      louver.castShadow = true;
      finishesGroup.add(louver);
    }

    // Terrace wooden pergola on right side of 2nd floor
    for (let i = 0; i < 6; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.09, 0.12), woodMat);
      beam.position.set(2.45, 5.0, -1.6 + i * 0.65);
      beam.castShadow = true;
      finishesGroup.add(beam);
    }
    const pergolaPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.1, 0.12), darkMetalMat);
    pergolaPost.position.set(3.2, 3.95, 2.1);
    const pergolaPost2 = pergolaPost.clone();
    pergolaPost2.position.set(3.2, 3.95, -1.7);
    finishesGroup.add(pergolaPost, pergolaPost2);

    // Glass balcony railing
    const railing = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.72, 0.05), glassMat);
    railing.position.set(2.45, 3.35, 2.58);
    finishesGroup.add(railing);

    // Interior furniture silhouettes (warm dining table + sofa)
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.8), woodMat);
    table.position.set(0.9, 0.78, 0.3);
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 0.75), plasterMat);
    sofa.position.set(-1.4, 0.55, 0.4);
    finishesGroup.add(gfFrontGlass, gfRightGlass, ufFrontGlass, table, sofa);
    root.add(finishesGroup);

    // STAGE 5: Final Landscaping, Reflection Pool, Walkways & Trees
    const landscapeGroup = new THREE.Group();

    // Reflection pool
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 1.5), darkConcreteMat);
    poolFrame.position.set(1.7, 0.05, 3.45);
    const poolWater = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.12, 1.25), waterMat);
    poolWater.position.set(1.7, 0.1, 3.45);

    // Grass pads
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.08, 9.6), grassMat);
    lawn.position.set(0, 0.01, 0);
    lawn.receiveShadow = true;

    // Stepping stones
    for (let i = 0; i < 4; i++) {
      const stone = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.45), concreteMat);
      stone.position.set(-1.3, 0.06, 3.0 + i * 0.65);
      stone.receiveShadow = true;
      landscapeGroup.add(stone);
    }

    // Architectural stylized trees
    const makeTree = (x: number, z: number, scale: number) => {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.5, 8), woodMat);
      trunk.position.y = 0.75;
      trunk.castShadow = true;
      const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), foliageMat);
      crown1.position.set(0, 1.85, 0);
      crown1.castShadow = true;
      const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6, 1), foliageMat);
      crown2.position.set(0.45, 1.55, 0.2);
      crown2.castShadow = true;
      g.add(trunk, crown1, crown2);
      g.position.set(x, 0.04, z);
      g.scale.setScalar(scale);
      return g;
    };

    landscapeGroup.add(
      lawn,
      poolFrame,
      poolWater,
      makeTree(-3.8, 3.3, 1.0),
      makeTree(-3.9, -2.8, 1.2),
      makeTree(3.9, -2.5, 0.9)
    );
    root.add(landscapeGroup);

    // Animation loop
    let animId = 0;
    let clockTime = 0;
    let lastTimestamp = performance.now();
    let lastStageIdx = -1;
    const CYCLE_DURATION = 17.5; // seconds per full loop

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      if (!pausedRef.current && manualStageRef.current === null) {
        clockTime += dt;
      }

      let t: number;
      if (manualStageRef.current !== null) {
        const stageTargets = [0.12, 0.30, 0.54, 0.74, 0.95];
        t = stageTargets[manualStageRef.current] ?? 0.95;
      } else {
        t = (clockTime % CYCLE_DURATION) / CYCLE_DURATION;
      }

      // Determine active stage
      const stageIdx =
        t < 0.18 ? 0 : t < 0.36 ? 1 : t < 0.60 ? 2 : t < 0.80 ? 3 : 4;

      if (stageIdx !== lastStageIdx || Math.floor(now / 120) % 2 === 0) {
        lastStageIdx = stageIdx;
        onStageChangeRef.current?.({
          index: stageIdx,
          label: STAGES[stageIdx].label,
          sublabel: STAGES[stageIdx].sublabel,
          progress: t,
        });
      }

      // Stage 1: Excavation lowers dirt block to reveal pit
      const p1 = easeOutCubic(t / 0.18);
      dirtBlock.scale.y = Math.max(0.02, 1 - p1 * 0.96);
      dirtBlock.position.y = -0.4 - p1 * 0.42;
      perimLine.visible = t < 0.45;

      // Stage 2: Foundation & Slab rise
      const p2 = easeOutCubic((t - 0.17) / 0.18);
      foundationGroup.visible = t > 0.16;
      footings.forEach((f, idx) => {
        const sub = easeOutCubic((p2 * 1.4) - idx * 0.04);
        f.scale.y = Math.max(0.01, sub);
      });
      const slabP = easeOutCubic((t - 0.24) / 0.12);
      groundSlab.scale.set(1, Math.max(0.01, slabP), 1);
      groundSlab.position.y = -0.05 + slabP * 0.21;

      // Stage 3: Walls & Second level grow vertically
      const p3 = easeOutCubic((t - 0.35) / 0.24);
      structureGroup.visible = t > 0.34;
      const gfP = easeOutCubic((t - 0.35) / 0.12);
      const midP = easeOutCubic((t - 0.44) / 0.08);
      const ufP = easeOutCubic((t - 0.49) / 0.11);

      [gfBackWall, gfLeftWall, gfRightPartial, gfInteriorDivider, frontCol].forEach((m) => {
        m.scale.y = Math.max(0.001, gfP);
        m.position.y = 0.32 + 1.2 * gfP;
      });
      midSlab.visible = t > 0.43;
      midSlab.scale.set(Math.max(0.01, midP), 1, Math.max(0.01, midP));

      [ufBackWall, ufLeftWall, ufRightWall].forEach((m) => {
        m.visible = t > 0.48;
        m.scale.y = Math.max(0.001, ufP);
        m.position.y = 3.0 + 1.1 * ufP;
      });
      roofSlab.visible = t > 0.55;
      const roofP = easeOutCubic((t - 0.55) / 0.06);
      roofSlab.scale.set(1, Math.max(0.01, roofP), 1);
      roofSlab.position.y = 5.2 + roofP * 0.12;

      // Stage 4: Glazing, Wood louvers, Interior lights
      const p4 = easeOutCubic((t - 0.60) / 0.18);
      finishesGroup.visible = t > 0.59;
      finishesGroup.scale.set(1, Math.max(0.01, p4), 1);
      interiorLight.intensity = p4 * 2.2;
      interiorLight2.intensity = p4 * 1.6;

      // Stage 5: Landscaping & Final Reveal
      const p5 = easeOutCubic((t - 0.78) / 0.14);
      landscapeGroup.visible = t > 0.77;
      landscapeGroup.scale.set(1, Math.max(0.01, p5), 1);
      poolWater.position.y = 0.1 + Math.sin(now * 0.0025) * 0.012;

      // Smooth architectural camera orbit
      const angle = 0.68 + Math.sin(now * 0.00028) * 0.32 + (focusedRef.current ? 0.12 : 0);
      const radius = focusedRef.current ? 13.8 : 15.2;
      camera.position.x = Math.cos(angle) * radius;
      camera.position.z = Math.sin(angle) * radius;
      camera.position.y = 7.8 + Math.sin(now * 0.0002) * 0.8 + p3 * 0.6;
      camera.lookAt(0, 1.7, 0);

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
