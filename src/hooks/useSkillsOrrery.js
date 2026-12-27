'use client';

import { useEffect, useRef } from 'react';
import { loadScultaGlb } from '../lib/loadScultaGlb';

const DEFAULT_ORRERY_VIEW = { yaw: 0.36, pitch: 0.52, zoom: 23.0 };
const DEFAULT_GALLERY_VIEW = { yaw: 0.0, pitch: 0.08, zoom: 14.0 };

function createGlowDotTexture(THREE) {
  const size = 32;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 224, 178, 1)');
  grad.addColorStop(0.35, 'rgba(255, 175, 92, 0.55)');
  grad.addColorStop(1, 'rgba(255, 159, 67, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

// Procedural studio softbox reflection map so beveled ceramic-gloss & metallic tools shine like studio renders.
function createStudioEnvMap(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060403);

  const panelGeo = new THREE.PlaneGeometry(7, 7);
  const panels = [
    { color: 0xffb86c, pos: [7, 6, 7], intensity: 1.15 },
    { color: 0xffe8c8, pos: [0, 9, 2], intensity: 0.8 },
    { color: 0xb98cff, pos: [-8, 3, -5], intensity: 0.8 },
    { color: 0xff6e5a, pos: [-6, -5, 7], intensity: 0.5 },
    { color: 0x7fd8ff, pos: [8, -2, -6], intensity: 0.48 },
  ];

  const tempMats = [];
  panels.forEach(({ color, pos, intensity }) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    tempMats.push(mat);
    const mesh = new THREE.Mesh(panelGeo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  });

  const envTarget = pmrem.fromScene(envScene, 0.035);
  panelGeo.dispose();
  tempMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return envTarget;
}

function getGalleryCols(w) {
  if (w < 540) return 3;
  if (w < 820) return 4;
  if (w < 1160) return 5;
  return 7;
}

function getGallerySlot(index, total, cols) {
  const rows = Math.ceil(total / cols);
  const col = index % cols;
  const row = Math.floor(index / cols);
  const spacingX = cols >= 7 ? 2.02 : cols >= 5 ? 1.88 : cols >= 4 ? 1.82 : 1.72;
  const spacingY = cols >= 7 ? 1.68 : cols >= 5 ? 1.64 : cols >= 4 ? 1.62 : 1.72;
  // Center partial bottom row nicely
  const itemsInRow = row === rows - 1 ? total - row * cols : cols;
  const x = (col - (itemsInRow - 1) / 2) * spacingX;
  const yOffset = cols >= 7 ? 0.34 : 0.08;
  const y = ((rows - 1) / 2 - row) * spacingY + yOffset;
  // Subtle concave amphitheater curve wraps side tools toward the camera (flatter on narrow screens)
  const curveScale = cols <= 4 ? 0.08 : 0.22;
  const z = -Math.pow(Math.abs(x) * curveScale, 1.8) * 1.1;
  return { x, y, z };
}

function useSkillsOrrery({
  stageRef,
  canvasRef,
  badgeRefs,
  rings,
  viewMode,
  activeRingId,
  paused,
  hoveredKey,
  selectedKey,
  resetSignal,
  onStatus,
}) {
  const stateRef = useRef({
    viewMode,
    activeRingId,
    paused,
    hoveredKey,
    selectedKey,
  });

  const viewTargetRef = useRef({ ...DEFAULT_ORRERY_VIEW });

  useEffect(() => {
    stateRef.current = { viewMode, activeRingId, paused, hoveredKey, selectedKey };
  }, [viewMode, activeRingId, paused, hoveredKey, selectedKey]);

  useEffect(() => {
    const base = viewMode === 'gallery' ? DEFAULT_GALLERY_VIEW : DEFAULT_ORRERY_VIEW;
    viewTargetRef.current = {
      ...viewTargetRef.current,
      yaw: base.yaw,
      pitch: base.pitch,
    };
  }, [viewMode, resetSignal]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const THREE = typeof window !== 'undefined' ? window.THREE : null;

    if (!stage || !canvas || !THREE) {
      onStatus?.('fallback');
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onStatus?.('fallback');
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const abortController = new AbortController();
    let disposed = false;
    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;
    let glbHandle = null;
    let toolsHandle = null;

    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1), 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;

    const scene = new THREE.Scene();
    const envTarget = createStudioEnvMap(THREE, renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0, 7, DEFAULT_ORRERY_VIEW.zoom);

    // Matte, high-contrast studio rig — zero glossy glare on tool icons
    const ambient = new THREE.AmbientLight(0xf6eee4, 0.28);
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.15);
    keyLight.position.set(5, 8, 9);
    const rimLight = new THREE.DirectionalLight(0xa474ff, 0.35);
    rimLight.position.set(-8, 4, -7);
    const fillLight = new THREE.DirectionalLight(0x88c8ff, 0.18);
    fillLight.position.set(-6, -3, 7);
    const coreLight = new THREE.PointLight(0xff9433, 1.15, 16, 1.7);
    coreLight.position.set(0, 0, 0);

    scene.add(ambient, keyLight, rimLight, fillLight, coreLight);

    // Wide soft bokeh star-dust field
    const dustCount = 150;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const r = 6.2 + ((i * 73) % 100) / 14;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - 2 * ((i + 0.5) / dustCount));
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.cos(phi) * 0.65;
      dustPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustTex = createGlowDotTexture(THREE);
    const dustMat = new THREE.PointsMaterial({
      color: 0xffca8f,
      map: dustTex,
      size: 0.22,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const worldGroup = new THREE.Group();
    const galleryGroup = new THREE.Group();
    scene.add(worldGroup);
    scene.add(galleryGroup);

    const gimbalNodes = [];
    const ringSpinNodes = [];
    const ringMaterials = [];
    const coreMaterials = [];
    const toolEntries = [];
    let coreNode = null;
    let coreHeartMat = null;
    let gearNode = null;
    let frameNode = null;
    let modeBlend = 0; // 0 = orrery, 1 = gallery

    const currentView = { ...DEFAULT_ORRERY_VIEW };

    const pointer = {
      dragging: false,
      x: 0,
      y: 0,
      hoverX: 0,
      hoverY: 0,
    };

    const totalTools = rings.reduce((sum, r) => sum + r.items.length, 0);
    const computeDesiredZoom = (w, h, mode) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.35);
      const fovRad = (camera.fov * Math.PI) / 180;
      const halfTan = Math.tan(fovRad / 2);

      if (mode === 'gallery') {
        const cols = getGalleryCols(w);
        const rows = Math.ceil(totalTools / cols);
        const sx = cols >= 7 ? 2.02 : cols >= 5 ? 1.88 : cols >= 4 ? 1.82 : 1.72;
        const sy = cols >= 7 ? 1.68 : cols >= 5 ? 1.64 : cols >= 4 ? 1.62 : 1.72;
        const halfW = (cols * sx) / 2 + (cols <= 3 ? 0.65 : 1.1);
        const halfH = (rows * sy) / 2 + (cols >= 7 ? 1.25 : 0.85);
        return Math.max(halfH / halfTan, halfW / (halfTan * aspect), cols <= 3 ? 11.5 : 13.6);
      }

      // Fit the entire R=7.05 7-orbit outer meridian armillary ring cleanly across desktop, tablet & portrait mobile
      const isNarrow = w < 640;
      const halfW = isNarrow ? 7.35 : 7.7;
      const halfH = isNarrow ? 7.25 : 7.45;
      return Math.max(halfH / halfTan, halfW / (halfTan * aspect), 22.8);
    };

    const resize = () => {
      const w = stage.clientWidth || 1000;
      const h = stage.clientHeight || 660;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const targetZoom = computeDesiredZoom(w, h, stateRef.current.viewMode);
      viewTargetRef.current.zoom = targetZoom;
      if (!pointer.dragging) {
        currentView.zoom = targetZoom;
      }
      camera.updateProjectionMatrix();
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const onPointerDown = (event) => {
      if (event.target.closest('button')) return;
      pointer.dragging = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      stage.classList.add('is-dragging');
      stage.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointer.hoverX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.hoverY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (!pointer.dragging) return;
      const dx = event.clientX - pointer.x;
      const dy = event.clientY - pointer.y;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      const isGallery = stateRef.current.viewMode === 'gallery';
      const yawLimit = isGallery ? 0.65 : Infinity;
      const rawYaw = viewTargetRef.current.yaw - dx * 0.0055;
      viewTargetRef.current.yaw = isGallery
        ? Math.max(-yawLimit, Math.min(yawLimit, rawYaw))
        : rawYaw;
      viewTargetRef.current.pitch = Math.max(
        isGallery ? -0.35 : -0.45,
        Math.min(isGallery ? 0.45 : 1.15, viewTargetRef.current.pitch + dy * 0.0045),
      );
    };

    const onPointerUp = (event) => {
      pointer.dragging = false;
      stage.classList.remove('is-dragging');
      stage.releasePointerCapture?.(event.pointerId);
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const tempVec = new THREE.Vector3();
    const podWorldPos = new THREE.Vector3();
    const galleryTargetPos = new THREE.Vector3();
    const tempQuat = new THREE.Quaternion();
    const spinQuat = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);

    const updateMaterialEmphasis = (t, galleryFactor) => {
      const { activeRingId: focusId, hoveredKey: hKey, selectedKey: sKey } = stateRef.current;
      const keyParts = (hKey || sKey || '').split(':');
      const focusedKeyRingId = keyParts.length === 2 ? keyParts[0] : null;
      const effectiveFocus = focusId || focusedKeyRingId;

      // In Gallery mode, keep the armillary frame very softly receding behind the 18 sculptures
      const structureDim = 1 - galleryFactor * 0.88;

      ringMaterials.forEach(({ ringId, railMats, toolMats }) => {
        const isHighlighted = !effectiveFocus || effectiveFocus === ringId;
        const railOpacity = Math.max(0.06, (isHighlighted ? 1 : 0.22) * structureDim);
        railMats.forEach((mat) => {
          const baseEm = mat.userData.baseEmissiveIntensity ?? 1;
          mat.emissiveIntensity +=
            (baseEm * (isHighlighted ? 1.15 : 0.3) * structureDim - mat.emissiveIntensity) * 0.1;
          const wantsTransparent = railOpacity < 0.99;
          if (mat.transparent !== wantsTransparent) {
            mat.transparent = wantsTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity += (railOpacity - mat.opacity) * 0.1;
        });

        const toolOpacity = isHighlighted ? 1 : 0.24;
        toolMats.forEach((mat) => {
          mat.emissiveIntensity = 0;
          const wantsTransparent = toolOpacity < 0.99;
          if (mat.transparent !== wantsTransparent) {
            mat.transparent = wantsTransparent;
            mat.needsUpdate = true;
          }
          mat.opacity += (toolOpacity - mat.opacity) * 0.1;
        });
      });

      coreMaterials.forEach((mat) => {
        const op = Math.max(0.06, structureDim);
        const wantsTransparent = op < 0.99;
        if (mat.transparent !== wantsTransparent) {
          mat.transparent = wantsTransparent;
          mat.needsUpdate = true;
        }
        mat.opacity += (op - mat.opacity) * 0.1;
      });

      if (coreHeartMat) {
        coreHeartMat.emissiveIntensity = (0.9 + Math.sin(t * 2.0) * 0.22) * structureDim;
      }
      coreLight.intensity = (2.1 + Math.sin(t * 2.0) * 0.35) * structureDim;
    };

    const projectBadges = (w, h, galleryFactor) => {
      const { activeRingId: focusId, hoveredKey: hKey, selectedKey: sKey } = stateRef.current;
      const hasFocus = Boolean(focusId);

      toolEntries.forEach(({ key, ringId, mount }) => {
        const el = badgeRefs.current.get(key);
        if (!el) return;

        mount.getWorldPosition(tempVec);
        const worldZ = tempVec.clone().applyMatrix4(camera.matrixWorldInverse).z;
        tempVec.project(camera);

        const sx = (tempVec.x * 0.5 + 0.5) * w;
        const sy = (-tempVec.y * 0.5 + 0.5) * h;

        const camDist = camera.position.length();
        const depthNorm = Math.max(0, Math.min(1, (camDist + 5.5 + worldZ) / 11.0));
        const isActive = key === (hKey || sKey || '');
        const isRingMatch = !hasFocus || focusId === ringId;
        const scale =
          galleryFactor > 0.5
            ? isActive
              ? 1.08
              : 1.0
            : (isActive ? 1.12 : 0.86 + depthNorm * 0.2) * (w < 640 ? 0.8 : 1);
        const opacity = isActive ? 1 : isRingMatch ? 0.85 + depthNorm * 0.15 : 0.18;

        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(isActive ? 1000 : Math.round(depthNorm * 500));
        el.style.opacity = opacity.toFixed(3);
      });
    };

    const animate = (time) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = time;

      const {
        viewMode: mode,
        paused: isPaused,
        hoveredKey: hKey,
        selectedKey: sKey,
        activeRingId: focusId,
      } = stateRef.current;
      const isGallery = mode === 'gallery';
      const targetBlend = isGallery ? 1 : 0;
      modeBlend += (targetBlend - modeBlend) * (prefersReducedMotion ? 1 : 0.085);

      const shouldSpin = !isPaused && !prefersReducedMotion;
      const speedMul = shouldSpin ? (hKey ? 0.2 : 1) : 0;
      elapsed += dt * (shouldSpin ? 1 : 0.06);

      const w = stage.clientWidth || 1000;
      const h = stage.clientHeight || 660;
      viewTargetRef.current.zoom = computeDesiredZoom(w, h, mode);

      const parallaxYaw = pointer.dragging || prefersReducedMotion ? 0 : pointer.hoverX * 0.07;
      const parallaxPitch = pointer.dragging || prefersReducedMotion ? 0 : pointer.hoverY * 0.045;

      currentView.yaw += (viewTargetRef.current.yaw + parallaxYaw - currentView.yaw) * 0.08;
      currentView.pitch += (viewTargetRef.current.pitch + parallaxPitch - currentView.pitch) * 0.08;
      currentView.zoom += (viewTargetRef.current.zoom - currentView.zoom) * 0.08;

      if (shouldSpin && !isGallery && !pointer.dragging && !hKey) {
        viewTargetRef.current.yaw += dt * 0.042;
      }

      const cosPitch = Math.cos(currentView.pitch);
      camera.position.set(
        Math.sin(currentView.yaw) * cosPitch * currentView.zoom,
        Math.sin(currentView.pitch) * currentView.zoom,
        Math.cos(currentView.yaw) * cosPitch * currentView.zoom,
      );
      camera.lookAt(0, 0, 0);

      // Animate Sculta mechanical armillary nodes
      if (coreNode) coreNode.rotation.y += dt * 0.30 * speedMul;
      if (gearNode) gearNode.rotation.y -= dt * 0.36 * speedMul;
      if (frameNode) frameNode.rotation.y += dt * 0.045 * speedMul;
      dust.rotation.y -= dt * 0.025 * speedMul;

      ringSpinNodes.forEach(({ node, speed, direction }) => {
        node.rotation.y += dt * speed * direction * speedMul * (1 - modeBlend * 0.65);
      });
      gimbalNodes.forEach(({ pivot, baseX, baseZ, index }) => {
        if (!prefersReducedMotion) {
          pivot.rotation.x = baseX + Math.sin(elapsed * 0.45 + index * 1.4) * 0.04;
          pivot.rotation.z = baseZ + Math.cos(elapsed * 0.36 + index * 1.9) * 0.035;
        }
      });

      // Position & animate every real 3D tool sculpture in world space (smoothly blending Orrery <-> Gallery!)
      const cols = getGalleryCols(w);
      const keyFocus = hKey || sKey || '';

      toolEntries.forEach(({ key, ringId, pod, mount, baseOrreryScale, index }) => {
        const isFocused = key === keyFocus;
        const isRingMatch = !focusId || focusId === ringId;
        const bob = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4 + index * 0.85) * 0.05;

        pod.getWorldPosition(podWorldPos);
        podWorldPos.y += (isFocused ? 0.62 : 0.44) + bob;

        const slot = getGallerySlot(index, toolEntries.length, cols);
        galleryTargetPos.set(slot.x, slot.y + bob * 1.1, slot.z + (isFocused ? 1.1 : 0));

        mount.position.lerpVectors(podWorldPos, galleryTargetPos, modeBlend);

        const mobileOrreryBoost = w < 540 ? 1.18 : w < 820 ? 1.08 : 1.0;
        const orreryScale = baseOrreryScale * mobileOrreryBoost * (isFocused ? 1.75 : isRingMatch ? 1.0 : 0.72);
        const galleryScale = (cols >= 7 ? 1.48 : cols >= 5 ? 1.42 : cols >= 4 ? 1.36 : 1.32) * (isFocused ? 1.4 : isRingMatch ? 1.0 : 0.72);
        const targetScale = orreryScale + (galleryScale - orreryScale) * modeBlend;
        mount.scale.setScalar(mount.scale.x + (targetScale - mount.scale.x) * 0.12);

        const showcaseYaw = isFocused
          ? Math.sin(elapsed * 1.55) * 0.65
          : Math.sin(elapsed * 0.65 + index * 1.15) * (isGallery ? 0.45 : 0.32);
        spinQuat.setFromAxisAngle(yAxis, prefersReducedMotion ? 0 : showcaseYaw);
        tempQuat.copy(camera.quaternion).multiply(spinQuat);
        mount.quaternion.copy(tempQuat);
      });

      updateMaterialEmphasis(time * 0.001, modeBlend);

      renderer.render(scene, camera);
      projectBadges(w, h, modeBlend);
    };

    Promise.all([
      loadScultaGlb('/models/skills-orrery.glb', THREE, abortController.signal),
      loadScultaGlb('/models/skill-tools.glb', THREE, abortController.signal),
    ])
      .then(([handle, tHandle]) => {
        if (disposed) {
          handle.dispose();
          tHandle.dispose();
          return;
        }
        glbHandle = handle;
        toolsHandle = tHandle;

        // Strip glossy/specular/emissive shine from all 3D tool icons for a clean velvety matte finish
        tHandle.materials.forEach((mat) => {
          mat.metalness = 0.04;
          mat.roughness = 0.92;
          mat.envMapIntensity = 0.05;
          mat.emissive.setRGB(0, 0, 0);
          mat.emissiveIntensity = 0;
          mat.userData.baseEmissiveIntensity = 0;
          mat.needsUpdate = true;
        });

        const { nodesByName } = handle;
        const orrery = nodesByName.get('orrery') || handle.root;

        coreNode = nodesByName.get('core') || null;
        gearNode = nodesByName.get('gear_ring') || null;
        frameNode = nodesByName.get('frame') || null;

        [coreNode, gearNode, frameNode].forEach((group) => {
          group?.traverse((child) => {
            if (child.isMesh && child.material && !coreMaterials.includes(child.material)) {
              coreMaterials.push(child.material);
              if (child.material.name === 'core_heart') {
                coreHeartMat = child.material;
              }
            }
          });
        });

        let toolCounter = 0;
        rings.forEach((ring, ringIndex) => {
          const ringNode = nodesByName.get(`ring_${ringIndex}`);
          if (!ringNode) return;

          const pivot = new THREE.Group();
          pivot.name = `gimbal_${ringIndex}`;
          pivot.rotation.set(ring.tiltX ?? 0.14, 0, ring.tiltZ ?? 0);
          pivot.add(ringNode);
          worldGroup.add(pivot);

          gimbalNodes.push({
            pivot,
            baseX: ring.tiltX ?? 0.14,
            baseZ: ring.tiltZ ?? 0,
            index: ringIndex,
          });
          ringSpinNodes.push({
            node: ringNode,
            speed: ring.speed,
            direction: ring.direction,
          });

          const railMats = [];
          const toolMats = [];
          ringNode.traverse((child) => {
            if (child.isMesh && child.material && !railMats.includes(child.material)) {
              railMats.push(child.material);
            }
          });

          ring.items.forEach((item, itemIndex) => {
            const pod = nodesByName.get(`pod_${ringIndex}_${itemIndex}`);
            const toolNode = tHandle.nodesByName.get(`tool_${item.slug}`);
            if (!pod || !toolNode) return;

            const mount = new THREE.Group();
            mount.name = `mount_${item.slug}`;
            const baseOrreryScale = ringIndex <= 1 ? 1.12 : ringIndex <= 3 ? 1.24 : 1.36;
            mount.scale.setScalar(baseOrreryScale);
            toolNode.position.set(0, 0, 0);
            mount.add(toolNode);
            galleryGroup.add(mount);

            toolNode.traverse((child) => {
              if (child.isMesh && child.material && !toolMats.includes(child.material)) {
                toolMats.push(child.material);
              }
            });

            toolEntries.push({
              key: `${ring.id}:${item.name}`,
              ringId: ring.id,
              pod,
              mount,
              baseOrreryScale,
              index: toolCounter,
            });
            toolCounter += 1;
          });

          ringMaterials.push({ ringId: ring.id, railMats, toolMats });
        });

        if (coreNode) worldGroup.add(coreNode);
        if (gearNode) worldGroup.add(gearNode);
        if (frameNode) worldGroup.add(frameNode);
        if (orrery && orrery !== handle.root && orrery.children.length > 0) {
          worldGroup.add(orrery);
        }

        // Prime world matrices before first render so tools spawn in their exact initial sockets
        worldGroup.updateMatrixWorld(true);
        toolEntries.forEach(({ pod, mount }) => {
          pod.getWorldPosition(podWorldPos);
          mount.position.set(podWorldPos.x, podWorldPos.y + 0.44, podWorldPos.z);
        });

        onStatus?.('ready');
        rafId = window.requestAnimationFrame(animate);
      })
      .catch((error) => {
        if (!disposed && error?.name !== 'AbortError') {
          onStatus?.('fallback');
        }
      });

    return () => {
      disposed = true;
      abortController.abort();
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      stage.classList.remove('is-dragging');
      dustGeo.dispose();
      dustMat.dispose();
      dustTex.dispose();
      envTarget.dispose();
      glbHandle?.dispose();
      toolsHandle?.dispose();
      renderer.dispose();
    };
  }, [stageRef, canvasRef, badgeRefs, rings, onStatus]);
}

export default useSkillsOrrery;
