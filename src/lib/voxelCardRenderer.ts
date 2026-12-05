"use client";

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

import lobbyData from "@/data/voxel-animals/lobby.json";
import farmData from "@/data/voxel-animals/farm.json";
import jungleData from "@/data/voxel-animals/jungle.json";
import toxicData from "@/data/voxel-animals/toxic.json";
import lavaData from "@/data/voxel-animals/lava.json";
import glowSeaData from "@/data/voxel-animals/glow_sea.json";
import christmasData from "@/data/voxel-animals/christmas.json";
import frostData from "@/data/voxel-animals/frost.json";
import galaxyData from "@/data/voxel-animals/galaxy.json";
import type { BiomeInfo, Rarity } from "@/data/zootoss";

interface VoxelPart {
  name: string;
  pivot?: number[];
  anim?: string | null;
  parent?: string | null;
  boxes: (number | string)[][];
}

interface VoxelAnimalSpec {
  id: string;
  name: string;
  rarity: string;
  colors: Record<string, string>;
  glow?: Record<string, number>;
  parts: VoxelPart[];
}

const ALL_ZONE_FILES = [
  lobbyData,
  farmData,
  jungleData,
  toxicData,
  lavaData,
  glowSeaData,
  christmasData,
  frostData,
  galaxyData,
] as unknown as { zone: string; animals: VoxelAnimalSpec[] }[];

const SPEC_BY_NAME = new Map<string, VoxelAnimalSpec>();
const SPEC_BY_ID = new Map<string, VoxelAnimalSpec>();

for (const zoneFile of ALL_ZONE_FILES) {
  for (const animal of zoneFile.animals) {
    SPEC_BY_NAME.set(animal.name.toLowerCase(), animal);
    SPEC_BY_ID.set(animal.id.toLowerCase(), animal);
  }
}

const RARITY_FRAME_COLORS: Record<Rarity, [string, string, string]> = {
  Common: ["#d2dbe4", "#687685", "#b8c2cc"],
  Rare: ["#7ccbff", "#1f5fbf", "#2f8cff"],
  Epic: ["#d59eff", "#5e22a8", "#a24bff"],
  Legendary: ["#fff099", "#b37400", "#ffc21a"],
  Mythic: ["#8affea", "#0b7a66", "#19e6c1"],
};

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.OrthographicCamera | null = null;
let sharedMaterial: THREE.MeshLambertMaterial | null = null;

const CARD_CACHE = new Map<string, string>();
const RENDER_SIZE = 540;

function initThree() {
  if (renderer) return;
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(RENDER_SIZE, RENDER_SIZE);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  scene = new THREE.Scene();
  // Exact "Sunny Day" lighting preset from Zoo Toss (src/animalThumbs.js)
  scene.add(new THREE.HemisphereLight("#D6ECFF", "#D8CFA8", 1.55));
  const sun = new THREE.DirectionalLight("#FFF7E6", 2.25);
  sun.position.set(0.5, 1, 1.2);
  scene.add(sun);

  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);

  sharedMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });
  sharedMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "attribute float glow;\nvarying float vGlow;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n  vGlow = glow;"
      );
    shader.fragmentShader =
      "varying float vGlow;\n" +
      shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * vGlow;"
      );
  };
}

function buildAnimalGroup(spec: VoxelAnimalSpec): THREE.Group {
  const group = new THREE.Group();
  const glowMap = spec.glow ?? {};
  const partMeshes: Record<
    string,
    { mesh: THREE.Mesh; pivot: number[]; parent: string | null }
  > = {};

  for (const part of spec.parts) {
    const pivot = part.pivot ?? [0, 0, 0];
    const geos: THREE.BufferGeometry[] = [];

    for (const box of part.boxes) {
      const [x, y, z, w, h, d, colorKey] = box as [
        number,
        number,
        number,
        number,
        number,
        number,
        string
      ];
      const geo = new THREE.BoxGeometry(w, h, d);
      geo.translate(x - pivot[0], y - pivot[1], z - pivot[2]);
      const hex = spec.colors[colorKey] ?? colorKey;
      const color = new THREE.Color(hex);
      const count = geo.attributes.position.count;
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = color.r;
        arr[i * 3 + 1] = color.g;
        arr[i * 3 + 2] = color.b;
      }
      geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
      geo.setAttribute(
        "glow",
        new THREE.BufferAttribute(
          new Float32Array(count).fill(glowMap[colorKey] || 0),
          1
        )
      );
      geos.push(geo);
    }

    if (geos.length === 0) continue;
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;

    const mesh = new THREE.Mesh(merged, sharedMaterial!);
    mesh.position.set(pivot[0], pivot[1], pivot[2]);
    group.add(mesh);
    partMeshes[part.name] = { mesh, pivot, parent: part.parent ?? null };
  }

  for (const entry of Object.values(partMeshes)) {
    if (!entry.parent || !partMeshes[entry.parent]) continue;
    const parent = partMeshes[entry.parent];
    parent.mesh.add(entry.mesh);
    entry.mesh.position.set(
      entry.pivot[0] - parent.pivot[0],
      entry.pivot[1] - parent.pivot[1],
      entry.pivot[2] - parent.pivot[2]
    );
  }

  return group;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderAnimalHoloCard(
  animalName: string,
  rarity: Rarity,
  biome: BiomeInfo
): string {
  if (typeof window === "undefined") return biome.cardImage;

  const cacheKey = `${biome.id}|${animalName}|${rarity}`;
  const cached = CARD_CACHE.get(cacheKey);
  if (cached) return cached;

  const spec = SPEC_BY_NAME.get(animalName.toLowerCase());
  if (!spec) return biome.cardImage;

  try {
    initThree();
    if (!renderer || !scene || !camera) return biome.cardImage;

    // 1. Render authentic 3D voxel animal offscreen
    const animalGroup = buildAnimalGroup(spec);
    animalGroup.rotation.y = -Math.PI / 5; // Exact 3/4 front angle from game
    scene.add(animalGroup);

    const box = new THREE.Box3().setFromObject(animalGroup);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const half = Math.max(size.x, size.y, size.z) * 0.64;

    camera.left = -half;
    camera.right = half;
    camera.top = half;
    camera.bottom = -half;
    camera.position.set(center.x + 6, center.y + 3.8, center.z + 10);
    camera.lookAt(center);
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);

    // Cleanup geometry after capture
    scene.remove(animalGroup);
    animalGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });

    // 2. Composite 630x880 collectible HoloCard canvas (63:88 ratio)
    const W = 630;
    const H = 880;
    const cardCanvas = document.createElement("canvas");
    cardCanvas.width = W;
    cardCanvas.height = H;
    const ctx = cardCanvas.getContext("2d");
    if (!ctx) return biome.cardImage;

    // Metallic outer frame based on rarity
    const [f1, f2, f3] = RARITY_FRAME_COLORS[rarity];
    const frameGrad = ctx.createLinearGradient(0, 0, W, H);
    frameGrad.addColorStop(0, f1);
    frameGrad.addColorStop(0.5, f2);
    frameGrad.addColorStop(1, f3);
    ctx.fillStyle = frameGrad;
    ctx.fillRect(0, 0, W, H);

    // Inner dark card body
    const pad = 24;
    drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 22);
    ctx.save();
    ctx.clip();

    // Biome atmospheric backdrop
    const bgGrad = ctx.createLinearGradient(0, pad, 0, H - pad);
    bgGrad.addColorStop(0, "#10172b");
    bgGrad.addColorStop(0.55, biome.groundColor + "55");
    bgGrad.addColorStop(1, "#0b101e");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Center accent radial aura behind animal
    const aura = ctx.createRadialGradient(
      W / 2,
      H * 0.44,
      20,
      W / 2,
      H * 0.44,
      290
    );
    aura.addColorStop(0, biome.accentColor + "55");
    aura.addColorStop(0.6, biome.groundColor + "22");
    aura.addColorStop(1, "rgba(11,16,30,0)");
    ctx.fillStyle = aura;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Isometric voxel pedestal platform
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(W / 2, H * 0.56);
    ctx.lineTo(W * 0.84, H * 0.67);
    ctx.lineTo(W / 2, H * 0.78);
    ctx.lineTo(W * 0.16, H * 0.67);
    ctx.closePath();
    ctx.fillStyle = biome.groundColor;
    ctx.globalAlpha = 0.85;
    ctx.fill();

    // Pedestal side lip
    ctx.beginPath();
    ctx.moveTo(W * 0.16, H * 0.67);
    ctx.lineTo(W / 2, H * 0.78);
    ctx.lineTo(W / 2, H * 0.815);
    ctx.lineTo(W * 0.16, H * 0.705);
    ctx.closePath();
    ctx.fillStyle = "#1b2233";
    ctx.globalAlpha = 0.75;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(W * 0.84, H * 0.67);
    ctx.lineTo(W / 2, H * 0.78);
    ctx.lineTo(W / 2, H * 0.815);
    ctx.lineTo(W * 0.84, H * 0.705);
    ctx.closePath();
    ctx.fillStyle = "#0f1524";
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.restore();

    // Soft ground contact shadow under animal
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(W / 2, H * 0.66, 130, 38, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(8, 12, 23, 0.45)";
    ctx.fill();
    ctx.restore();

    // Draw the authentic Three.js 3D voxel animal render
    const drawW = 490;
    const drawH = 490;
    ctx.drawImage(
      renderer.domElement,
      (W - drawW) / 2,
      H * 0.15,
      drawW,
      drawH
    );

    // Subtle inner rim highlight
    drawRoundedRect(ctx, pad + 2, pad + 2, W - (pad + 2) * 2, H - (pad + 2) * 2, 20);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();

    const dataUrl = cardCanvas.toDataURL("image/png");
    CARD_CACHE.set(cacheKey, dataUrl);
    return dataUrl;
  } catch {
    return biome.cardImage;
  }
}
