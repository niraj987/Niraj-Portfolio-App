"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export const LiquidFluidBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 1.3, 4.2);
    camera.lookAt(0, 0, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 3. Dynamic Lighting with Purple, Silver & Deep Blue (Reduced Gold)
    const ambientLight = new THREE.AmbientLight(0x0a0f24, 1.8);
    scene.add(ambientLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 5.0, 14);
    purpleLight.position.set(2.5, 2.8, 1.5);
    scene.add(purpleLight);

    const silverLight = new THREE.PointLight(0xe2e8f0, 3.5, 12);
    silverLight.position.set(-3, 2.2, 2);
    scene.add(silverLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 3.5, 11);
    cyanLight.position.set(0, -1, 3);
    scene.add(cyanLight);

    // 4. Fluid Ribbon Waves (Left to Right flowing mesh - Increased Animation Amplitude)
    const fluidGeometry = new THREE.PlaneGeometry(18, 11, 130, 90);
    fluidGeometry.rotateX(-Math.PI * 0.42);

    const fluidMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x070b1a,
      emissive: 0x090e24,
      roughness: 0.1,
      metalness: 0.4,
      clearcoat: 0.95,
      clearcoatRoughness: 0.08,
      transmission: 0.45,
      ior: 1.33,
      wireframe: false,
    });

    const fluidMesh = new THREE.Mesh(fluidGeometry, fluidMaterial);
    fluidMesh.position.set(0, -0.55, 0);
    scene.add(fluidMesh);

    // Secondary iridescent violet/silver mixing ribbon (Slightly enhanced)
    const ribbonGeom = new THREE.PlaneGeometry(16, 6, 90, 45);
    ribbonGeom.rotateX(-Math.PI * 0.44);
    const ribbonMaterial = new THREE.MeshStandardMaterial({
      color: 0x9333ea, // Vivid Purple
      roughness: 0.18,
      metalness: 0.65,
      transparent: true,
      opacity: 0.38,
      wireframe: true,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeom, ribbonMaterial);
    ribbonMesh.position.set(0, -0.42, 0.25);
    scene.add(ribbonMesh);

    // 5. Droplet Splashing System (Silver, Purple & Iridescent droplets)
    const dropletCount = 75;
    const dropletGeometry = new THREE.SphereGeometry(0.048, 14, 14);

    const liquidDropletMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1.0,
      transmission: 0.75,
      ior: 1.33,
    });

    const purpleDropletMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7, // Bright Purple
      roughness: 0.2,
      metalness: 0.8,
    });

    const silverDropletMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // Silver/Platinum
      roughness: 0.15,
      metalness: 0.9,
    });

    interface DropletData {
      mesh: THREE.Mesh;
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      initialVy: number;
      splashing: boolean;
      life: number;
      scale: number;
    }

    const droplets: DropletData[] = [];

    for (let i = 0; i < dropletCount; i++) {
      let mat: THREE.Material = liquidDropletMat;
      if (i % 4 === 0) mat = purpleDropletMat;
      else if (i % 6 === 0) mat = silverDropletMat;

      const dMesh = new THREE.Mesh(dropletGeometry, mat);
      const startX = (Math.random() - 0.5) * 9;
      const startZ = (Math.random() - 0.5) * 4.5;
      const initialVy = 0.045 + Math.random() * 0.065;

      dMesh.position.set(startX, -0.55, startZ);
      scene.add(dMesh);

      droplets.push({
        mesh: dMesh,
        x: startX,
        y: -0.55 + Math.random() * 0.5,
        z: startZ,
        vx: 0.01 + Math.random() * 0.018, // Left to right drift
        vy: initialVy,
        vz: (Math.random() - 0.5) * 0.01,
        initialVy: initialVy,
        splashing: false,
        life: Math.random(),
        scale: 0.55 + Math.random() * 0.85,
      });
    }

    // Splash ripple rings on surface
    const rippleCount = 14;
    const rippleGeometry = new THREE.RingGeometry(0.045, 0.08, 24);
    rippleGeometry.rotateX(-Math.PI / 2);
    const rippleMaterial = new THREE.MeshBasicMaterial({
      color: 0x9333ea, // Purple ripple
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
    });

    const ripples = Array.from({ length: rippleCount }, () => {
      const rMesh = new THREE.Mesh(rippleGeometry, rippleMaterial.clone());
      rMesh.position.set(0, -0.53, 0);
      scene.add(rMesh);
      return {
        mesh: rMesh,
        active: false,
        scale: 1,
        maxScale: 2.8 + Math.random() * 2.2,
        opacity: 0,
      };
    });

    // 6. Fluid wave vertices cache
    const posAttr = fluidGeometry.attributes.position;
    const count = posAttr.count;
    const originalZ = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      originalZ[i] = posAttr.getZ(i);
    }

    const ribbonPosAttr = ribbonMesh.geometry.attributes.position;
    const ribbonCount = ribbonPosAttr.count;
    const ribbonOrigZ = new Float32Array(ribbonCount);
    for (let i = 0; i < ribbonCount; i++) {
      ribbonOrigZ[i] = ribbonPosAttr.getZ(i);
    }

    const handleResize = () => {
      if (!container) return;
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // 7. Animation Loop with slightly increased mesh dynamics
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();

      // Increased wave amplitudes and speed for noticeable liquid mixing
      for (let i = 0; i < count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);

        // Fluid flowing horizontally (left -> right) with enhanced harmonics
        const wave1 = Math.sin(x * 1.3 - t * 2.1 + y * 0.9) * 0.32;
        const wave2 = Math.cos(x * 2.3 - t * 2.8 + y * 1.6) * 0.17;
        const wave3 = Math.sin((x + y) * 3.1 - t * 2.2) * 0.1;

        posAttr.setZ(i, originalZ[i] + wave1 + wave2 + wave3);
      }
      posAttr.needsUpdate = true;
      fluidGeometry.computeVertexNormals();

      // Ribbon wave
      for (let i = 0; i < ribbonCount; i++) {
        const rx = ribbonPosAttr.getX(i);
        const ry = ribbonPosAttr.getY(i);
        const rWave = Math.sin(rx * 1.6 - t * 2.4 + ry * 1.3) * 0.36;
        ribbonPosAttr.setZ(i, ribbonOrigZ[i] + rWave);
      }
      ribbonPosAttr.needsUpdate = true;

      // Dynamic light orbits (Purple & Silver)
      purpleLight.position.x = Math.sin(t * 0.7) * 4.5 + 1;
      purpleLight.position.y = 2.4 + Math.sin(t * 0.9) * 0.6;
      silverLight.position.x = Math.cos(t * 0.6) * 4.5 - 1;

      // Animate Droplets with splashing physics
      droplets.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        d.z += d.vz;

        d.vy -= 0.002;

        if (d.y <= -0.53 && d.vy < 0) {
          d.y = -0.53;
          d.vy = d.initialVy * (0.7 + Math.random() * 0.35);
          d.vx = 0.008 + Math.random() * 0.015;

          const freeRipple = ripples.find((r) => !r.active);
          if (freeRipple) {
            freeRipple.active = true;
            freeRipple.mesh.position.set(d.x, -0.52, d.z);
            freeRipple.scale = 0.2;
            freeRipple.opacity = 0.65;
          }
        }

        if (d.x > 8.5) {
          d.x = -8.5 - Math.random() * 2;
          d.y = -0.5 + Math.random() * 0.3;
          d.vy = 0.045 + Math.random() * 0.055;
        }

        d.mesh.position.set(d.x, d.y, d.z);
        d.mesh.scale.setScalar(d.scale);
      });

      // Animate ripples
      ripples.forEach((r) => {
        if (!r.active) return;
        r.scale += 0.055;
        r.opacity -= 0.018;

        r.mesh.scale.set(r.scale, r.scale, 1);
        (r.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, r.opacity);

        if (r.opacity <= 0) {
          r.active = false;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};
