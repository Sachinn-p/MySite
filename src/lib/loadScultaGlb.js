// ponytail: minimal GLB v2 loader for Sculta's extension-free PBR exports (VEC3/f32, SCALAR/u16|u32, TRS).
// Avoids bundling a duplicate `three` + GLTFLoader (~600 KB) alongside the r128 global loaded in layout.jsx.
// Upgrade to `GLTFLoader` if future models add textures, skins, byteStride, or draco/meshopt extensions.

const TYPE_SIZE = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
};

function readAccessor(gltf, binBuffer, accessorIndex) {
  const accessor = gltf.accessors[accessorIndex];
  const view = gltf.bufferViews[accessor.bufferView];
  const count = accessor.count * (TYPE_SIZE[accessor.type] || 1);
  const offset = (view.byteOffset || 0) + (accessor.byteOffset || 0);
  const raw = binBuffer.slice(offset, offset + count * (accessor.componentType === 5123 ? 2 : 4));

  if (accessor.componentType === 5126) {
    return new Float32Array(raw);
  }
  if (accessor.componentType === 5123) {
    return new Uint16Array(raw);
  }
  if (accessor.componentType === 5125) {
    return new Uint32Array(raw);
  }
  throw new Error(`Unsupported glTF accessor componentType: ${accessor.componentType}`);
}

export async function loadScultaGlb(url, THREE, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  const buffer = await response.arrayBuffer();
  const header = new DataView(buffer, 0, 20);
  const magic = header.getUint32(0, true);
  if (magic !== 0x46546c67) {
    throw new Error('Invalid GLB header magic');
  }

  const jsonLength = header.getUint32(12, true);
  const jsonBytes = new Uint8Array(buffer, 20, jsonLength);
  const gltf = JSON.parse(new TextDecoder().decode(jsonBytes));

  const binChunkStart = 20 + jsonLength;
  const binHeader = new DataView(buffer, binChunkStart, 8);
  const binLength = binHeader.getUint32(0, true);
  const binBuffer = buffer.slice(binChunkStart + 8, binChunkStart + 8 + binLength);

  const materials = (gltf.materials || []).map((mat) => {
    const pbr = mat.pbrMetallicRoughness || {};
    const base = pbr.baseColorFactor || [0.8, 0.8, 0.8, 1];
    const emissive = mat.emissiveFactor || [0, 0, 0];

    const material = new THREE.MeshStandardMaterial({
      name: mat.name || '',
      color: new THREE.Color(base[0], base[1], base[2]),
      metalness: pbr.metallicFactor ?? 0,
      roughness: pbr.roughnessFactor ?? 0.5,
      emissive: new THREE.Color(emissive[0], emissive[1], emissive[2]),
      emissiveIntensity: 1,
      transparent: base[3] < 0.999,
      opacity: base[3],
    });
    material.userData.baseEmissiveIntensity = 1;
    material.userData.baseOpacity = base[3];
    return material;
  });

  const fallbackMaterial = new THREE.MeshStandardMaterial({
    color: 0x8a6844,
    metalness: 0.6,
    roughness: 0.4,
  });

  const meshCache = new Map();
  const nodesByName = new Map();

  const buildMeshGroup = (meshIndex) => {
    if (meshCache.has(meshIndex)) {
      return meshCache.get(meshIndex);
    }

    const meshDef = gltf.meshes[meshIndex];
    const primitives = meshDef.primitives.map((prim) => {
      const geometry = new THREE.BufferGeometry();
      if (prim.attributes.POSITION !== undefined) {
        const pos = readAccessor(gltf, binBuffer, prim.attributes.POSITION);
        geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      }
      if (prim.attributes.NORMAL !== undefined) {
        const norm = readAccessor(gltf, binBuffer, prim.attributes.NORMAL);
        geometry.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
      }
      if (prim.indices !== undefined) {
        const idx = readAccessor(gltf, binBuffer, prim.indices);
        geometry.setIndex(new THREE.BufferAttribute(idx, 1));
      } else if (!prim.attributes.NORMAL) {
        geometry.computeVertexNormals();
      }
      const material = prim.material !== undefined ? materials[prim.material] : fallbackMaterial;
      return { geometry, material };
    });

    meshCache.set(meshIndex, primitives);
    return primitives;
  };

  const buildNode = (nodeIndex) => {
    const def = gltf.nodes[nodeIndex];
    const obj = new THREE.Group();
    if (def.name) {
      obj.name = def.name;
      nodesByName.set(def.name, obj);
    }
    if (def.translation) {
      obj.position.set(def.translation[0], def.translation[1], def.translation[2]);
    }
    if (def.rotation) {
      obj.quaternion.set(def.rotation[0], def.rotation[1], def.rotation[2], def.rotation[3]);
    }
    if (def.scale) {
      obj.scale.set(def.scale[0], def.scale[1], def.scale[2]);
    }
    if (def.mesh !== undefined) {
      const prims = buildMeshGroup(def.mesh);
      prims.forEach(({ geometry, material }) => {
        obj.add(new THREE.Mesh(geometry, material));
      });
    }
    if (def.children) {
      def.children.forEach((childIndex) => {
        obj.add(buildNode(childIndex));
      });
    }
    return obj;
  };

  const sceneDef = gltf.scenes[gltf.scene || 0];
  const root = new THREE.Group();
  root.name = 'glb_root';
  sceneDef.nodes.forEach((nodeIndex) => {
    root.add(buildNode(nodeIndex));
  });

  const dispose = () => {
    const geometries = new Set();
    meshCache.forEach((prims) => prims.forEach(({ geometry }) => geometries.add(geometry)));
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    fallbackMaterial.dispose();
  };

  return { root, nodesByName, materials, dispose };
}
