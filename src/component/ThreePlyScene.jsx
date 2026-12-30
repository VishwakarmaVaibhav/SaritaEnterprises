import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const createWoodTexture = (baseHex, grainHex, accentHex, maxAniso) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 1024, 1024);

  // Fine organic wood grain fibers
  for (let i = 0; i < 420; i++) {
    ctx.strokeStyle = i % 4 === 0 ? accentHex : grainHex;
    ctx.globalAlpha = 0.06 + Math.random() * 0.14;
    ctx.lineWidth = 0.8 + Math.random() * 2.4;
    ctx.beginPath();
    const y = Math.random() * 1024;
    const wave = (Math.random() - 0.5) * 26;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(320, y + wave, 680, y - wave, 1024, y + (Math.random() - 0.5) * 14);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
};

const createPlyEdgeTexture = (maxAniso) => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const layers = [
    "#ebd2af", "#8d5e35", "#e2c093", "#754b27",
    "#ebd2af", "#99683d", "#dfc094", "#6e4624",
    "#ebd2af", "#8d5e35",
  ];
  const h = 512 / layers.length;
  layers.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(0, i * h, 512, h + 1);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
};

const ThreePlyScene = ({ triggerId = "#about" }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.7, 6.0);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Studio Lighting
    const hemi = new THREE.HemisphereLight(0xfff7ec, 0x70563c, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 1.6);
    keyLight.position.set(3.5, 5.5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9a46c, 0.65);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    // Shadow-catching floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.52;
    floor.receiveShadow = true;
    scene.add(floor);

    // High-res wood & ply materials
    const birchTex = createWoodTexture("#dfbe94", "#9a6c42", "#c89d6b", maxAniso);
    const teakTex = createWoodTexture("#b37846", "#5e3618", "#8f592c", maxAniso);
    const walnutTex = createWoodTexture("#6b4427", "#361e0e", "#523119", maxAniso);
    const edgeTex = createPlyEdgeTexture(maxAniso);

    const makeBoardMat = (faceTex, clearcoat) => [
      new THREE.MeshStandardMaterial({ map: edgeTex, roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ map: edgeTex, roughness: 0.72 }),
      new THREE.MeshPhysicalMaterial({ map: faceTex, roughness: 0.36, clearcoat, clearcoatRoughness: 0.25 }),
      new THREE.MeshPhysicalMaterial({ map: faceTex, roughness: 0.42 }),
      new THREE.MeshStandardMaterial({ map: edgeTex, roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ map: edgeTex, roughness: 0.72 }),
    ];

    const group = new THREE.Group();
    scene.add(group);

    // 3 boards: Birch Marine Ply (bottom), Teak Veneer (middle), Smoked Walnut (top)
    const board1 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.18, 1.8), makeBoardMat(birchTex, 0.2));
    const board2 = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.6), makeBoardMat(teakTex, 0.35));
    const board3 = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.15, 1.4), makeBoardMat(walnutTex, 0.45));

    [board1, board2, board3].forEach((b) => {
      b.castShadow = true;
      b.receiveShadow = true;
      group.add(b);
    });

    // Initial exploded/separated state (kept safely inside camera frustum)
    board1.position.set(-0.75, -0.35, 0.15);
    board1.rotation.set(0.12, -0.55, -0.08);

    board2.position.set(0.75, 0.15, -0.15);
    board2.rotation.set(-0.1, 0.7, 0.1);

    board3.position.set(-0.45, 0.65, 0.2);
    board3.rotation.set(0.15, -0.75, 0.12);

    group.rotation.y = -0.45;

    // GSAP ScrollTrigger: dramatic 3D joinery assembly on scroll
    const st = gsap.timeline({
      scrollTrigger: {
        trigger: triggerId,
        start: "top 90%",
        end: "bottom 35%",
        scrub: 0.8,
      },
    });

    st.to(board1.position, { x: 0, y: -0.32, z: 0, ease: "power2.out" }, 0)
      .to(board1.rotation, { x: 0, y: 0.12, z: 0, ease: "power2.out" }, 0)
      .to(board2.position, { x: 0.06, y: -0.14, z: 0.04, ease: "power2.out" }, 0.08)
      .to(board2.rotation, { x: 0, y: 0.36, z: 0, ease: "power2.out" }, 0.08)
      .to(board3.position, { x: -0.04, y: 0.03, z: -0.02, ease: "power2.out" }, 0.16)
      .to(board3.rotation, { x: 0, y: -0.18, z: 0, ease: "power2.out" }, 0.16)
      .to(group.rotation, { y: 1.4, ease: "none" }, 0);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = null;
    let isVisible = false;
    const animate = () => {
      if (!isVisible) return;
      animId = requestAnimationFrame(animate);
      group.rotation.y += 0.0018;
      renderer.render(scene, camera);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          if (!animId) animate();
        } else if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(container);
    renderer.render(scene, camera);

    return () => {
      io.disconnect();
      if (animId) cancelAnimationFrame(animId);
      st.kill();
      window.removeEventListener("resize", onResize);
      birchTex.dispose();
      teakTex.dispose();
      walnutTex.dispose();
      edgeTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [triggerId]);

  return <div ref={mountRef} className="w-full h-80 sm:h-96" />;
};

export default ThreePlyScene;
