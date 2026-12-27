import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const makeWoodTex = (base, grain, aniso) => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 360; i++) {
    ctx.strokeStyle = grain;
    ctx.globalAlpha = 0.07 + Math.random() * 0.12;
    ctx.lineWidth = 0.8 + Math.random() * 2;
    ctx.beginPath();
    const x = Math.random() * 1024;
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + (Math.random() - 0.5) * 18,
      340,
      x + (Math.random() - 0.5) * 18,
      680,
      x,
      1024
    );
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
};

const PaperToPerfection = () => {
  const sectionRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const container = canvasWrapRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(3.4, 2.35, 4.6);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Studio Blender-style Lighting
    const hemi = new THREE.HemisphereLight(0xfff9f0, 0x6b5642, 0.8);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xfff2de, 1.7);
    sunLight.position.set(4.5, 6.5, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    const coveLight = new THREE.PointLight(0xffcf96, 1.4, 7);
    coveLight.position.set(0, 1.85, -0.7);
    scene.add(coveLight);

    // Textures & Materials
    const teakTex = makeWoodTex("#a86f3e", "#542e12", maxAniso);
    const walnutTex = makeWoodTex("#5e3b22", "#2d180a", maxAniso);
    const oakFloorTex = makeWoodTex("#d7b992", "#9e784f", maxAniso);

    const plasterMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe6,
      roughness: 0.88,
      transparent: true,
      opacity: 0,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      map: oakFloorTex,
      roughness: 0.55,
      transparent: true,
      opacity: 0,
    });
    const walnutMat = new THREE.MeshPhysicalMaterial({
      map: walnutTex,
      roughness: 0.35,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      transparent: true,
      opacity: 0,
    });
    const teakMat = new THREE.MeshPhysicalMaterial({
      map: teakTex,
      roughness: 0.4,
      clearcoat: 0.25,
      transparent: true,
      opacity: 0,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a96a,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0,
    });

    const room = new THREE.Group();
    scene.add(room);

    // 1. Blueprint Drafting Grid & Wireframe Outline (Paper stage)
    const grid = new THREE.GridHelper(4.2, 14, 0x9a6b3a, 0xd6c7b2);
    grid.position.y = -0.6;
    room.add(grid);

    const blueprintMat = new THREE.LineBasicMaterial({
      color: 0x8a5d32,
      transparent: true,
      opacity: 0.9,
    });

    const addBlueprintBox = (w, h, d, x, y, z) => {
      const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d));
      const line = new THREE.LineSegments(edges, blueprintMat);
      line.position.set(x, y, z);
      room.add(line);
      return line;
    };

    addBlueprintBox(3.4, 0.08, 2.4, 0, -0.56, 0); // Floor outline
    addBlueprintBox(3.4, 2.2, 0.12, 0, 0.54, -1.14); // Back wall outline
    addBlueprintBox(0.12, 2.2, 2.4, -1.64, 0.54, 0); // Side wall outline
    addBlueprintBox(1.5, 1.85, 0.48, -0.78, 0.36, -0.84); // Wardrobe outline
    addBlueprintBox(1.35, 0.36, 0.42, 0.72, -0.1, -0.86); // Console outline

    // 2. Architectural Walls & Floor (Structure stage)
    const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 2.4), floorMat);
    floorMesh.position.set(0, -0.56, 0);
    floorMesh.receiveShadow = true;
    room.add(floorMesh);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 0.12), plasterMat);
    backWall.position.set(0, 0.54, -1.14);
    backWall.scale.y = 0.01;
    backWall.receiveShadow = true;
    room.add(backWall);

    const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 2.4), plasterMat);
    sideWall.position.set(-1.64, 0.54, 0);
    sideWall.scale.y = 0.01;
    sideWall.receiveShadow = true;
    room.add(sideWall);

    // 3. Bespoke Carpentry: Fluted Wall Paneling + Wardrobe + Floating Console + Brass Handles
    const carpentryGroup = new THREE.Group();
    room.add(carpentryGroup);

    // Wardrobe body
    const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.85, 0.48), walnutMat);
    wardrobe.position.set(-0.78, 0.36, -0.84);
    wardrobe.castShadow = true;
    wardrobe.receiveShadow = true;
    carpentryGroup.add(wardrobe);

    // Brass wardrobe handles
    [-0.95, -0.62].forEach((hx) => {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.42, 0.03), brassMat);
      handle.position.set(hx, 0.38, -0.59);
      carpentryGroup.add(handle);
    });

    // Fluted Vertical Wooden Slats behind TV/Console
    for (let i = 0; i < 11; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.85, 0.05), teakMat);
      slat.position.set(0.12 + i * 0.125, 0.38, -1.05);
      slat.castShadow = true;
      carpentryGroup.add(slat);
    }

    // Floating TV / Credenza Console
    const consoleUnit = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.36, 0.42), walnutMat);
    consoleUnit.position.set(0.72, -0.1, -0.86);
    consoleUnit.castShadow = true;
    consoleUnit.receiveShadow = true;
    carpentryGroup.add(consoleUnit);

    // Console Brass Trim
    const consoleTrim = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.025, 0.02), brassMat);
    consoleTrim.position.set(0.72, 0.08, -0.65);
    carpentryGroup.add(consoleTrim);

    carpentryGroup.position.y = 0.6;

    // GSAP ScrollTrigger: Paper Blueprint -> Walls Rise -> Carpentry Built -> Perfection
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        end: "bottom 40%",
        scrub: 0.7,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.33) setStage(0);
          else if (p < 0.68) setStage(1);
          else setStage(2);
        },
      },
    });

    tl.to(floorMat, { opacity: 1, duration: 0.25 }, 0.15)
      .to(plasterMat, { opacity: 1, duration: 0.25 }, 0.2)
      .to(backWall.scale, { y: 1, duration: 0.35, ease: "power2.out" }, 0.2)
      .to(sideWall.scale, { y: 1, duration: 0.35, ease: "power2.out" }, 0.25)
      .to(walnutMat, { opacity: 1, duration: 0.3 }, 0.45)
      .to(teakMat, { opacity: 1, duration: 0.3 }, 0.5)
      .to(brassMat, { opacity: 1, duration: 0.25 }, 0.6)
      .to(carpentryGroup.position, { y: 0, duration: 0.4, ease: "power3.out" }, 0.45)
      .to(blueprintMat, { opacity: 0.08, duration: 0.3 }, 0.68)
      .to(room.rotation, { y: -0.35, duration: 1, ease: "none" }, 0);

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

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      tl.kill();
      window.removeEventListener("resize", onResize);
      teakTex.dispose();
      walnutTex.dispose();
      oakFloorTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const steps = [
    { label: "01 • On Paper", desc: "Site measurement, layout blueprint, and joinery plan." },
    { label: "02 • Structure & Walls", desc: "Leveling, wall framing, and electrical routing." },
    { label: "03 • Perfection", desc: "Veneer wardrobes, fluted panels, and brass hardware." },
  ];

  return (
    <section
      id="craft-process"
      ref={sectionRef}
      className="py-12 md:py-20 bg-white border-t border-gray-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-6 md:mb-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9A6B3A] font-semibold mb-1.5">
            From Paper to Perfection
          </p>
          <h2
            className="text-3xl sm:text-4xl font-semibold text-[#141210]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Watch a Space Build on Scroll
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 bg-[#FAF7F2] border border-[#E2D9CC] overflow-hidden">
            <div ref={canvasWrapRef} className="w-full h-[300px] sm:h-[400px] md:h-[440px]" />
          </div>

          <div className="lg:col-span-4 space-y-3">
            {steps.map((s, idx) => (
              <div
                key={s.label}
                className={`p-4 border transition-all duration-300 ${
                  stage === idx
                    ? "bg-[#FAF7F2] border-[#9A6B3A] shadow-sm"
                    : "bg-white border-gray-200 opacity-65"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.18em] font-bold text-[#9A6B3A] mb-1">
                  {s.label}
                </p>
                <p className="text-sm text-gray-700">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaperToPerfection;
