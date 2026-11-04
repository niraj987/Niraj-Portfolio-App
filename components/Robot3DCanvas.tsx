"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Robot3DCanvasProps {
  mood?: "happy" | "thinking" | "explaining" | "waving";
  isSpeaking?: boolean;
  className?: string;
  enableInteraction?: boolean;
}

export const Robot3DCanvas: React.FC<Robot3DCanvasProps> = ({
  mood = "happy",
  isSpeaking = false,
  className = "w-full h-full",
  enableInteraction = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    mood,
    isSpeaking,
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
  });

  // Keep stateRef synced with props
  useEffect(() => {
    stateRef.current.mood = mood;
    stateRef.current.isSpeaking = isSpeaking;
  }, [mood, isSpeaking]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 300;
    let height = container.clientHeight || 300;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x60a5fa, 2.5);
    dirLight.position.set(3, 4, 4);
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0xec4899, 2.0);
    backLight.position.set(-3, -2, -2);
    scene.add(backLight);

    const chestPointLight = new THREE.PointLight(0x06b6d4, 3, 4);
    chestPointLight.position.set(0, 0, 1.5);
    scene.add(chestPointLight);

    // 4. Robot Hierarchy
    const robotRoot = new THREE.Group();
    scene.add(robotRoot);

    // Materials
    const chassisMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111827,
      metalness: 0.85,
      roughness: 0.25,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.6,
      roughness: 0.3,
    });

    const visorMaterial = new THREE.MeshStandardMaterial({
      color: 0x050505,
      metalness: 0.9,
      roughness: 0.1,
    });

    const eyeGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });

    const coreGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
    });

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });

    // --- Robot Head Group ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.75, 0);
    robotRoot.add(headGroup);

    // Head Base (Rounded look using Cylinder + Sphere caps)
    const headGeometry = new THREE.CylinderGeometry(0.55, 0.5, 0.75, 32);
    const headMesh = new THREE.Mesh(headGeometry, chassisMaterial);
    headGroup.add(headMesh);

    // Head Dome Top
    const domeGeometry = new THREE.SphereGeometry(0.55, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const domeMesh = new THREE.Mesh(domeGeometry, chassisMaterial);
    domeMesh.position.y = 0.375;
    headGroup.add(domeMesh);

    // Curved Visor Screen
    const visorGeometry = new THREE.CylinderGeometry(0.56, 0.51, 0.38, 32, 1, false, -Math.PI * 0.32, Math.PI * 0.64);
    const visorMesh = new THREE.Mesh(visorGeometry, visorMaterial);
    visorMesh.position.set(0, 0.05, 0.02);
    headGroup.add(visorMesh);

    // Robot Eyes (Two digital horizontal pill bars)
    const eyeGeom = new THREE.BoxGeometry(0.16, 0.06, 0.04);
    const leftEye = new THREE.Mesh(eyeGeom, eyeGlowMaterial);
    leftEye.position.set(-0.2, 0.06, 0.53);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeom, eyeGlowMaterial);
    rightEye.position.set(0.2, 0.06, 0.53);
    headGroup.add(rightEye);

    // Antenna & Beacon
    const antennaStemGeom = new THREE.CylinderGeometry(0.02, 0.03, 0.35, 12);
    const antennaStem = new THREE.Mesh(antennaStemGeom, accentMaterial);
    antennaStem.position.set(0, 0.85, 0);
    headGroup.add(antennaStem);

    const beaconGeom = new THREE.SphereGeometry(0.08, 16, 16);
    const beaconMaterial = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const beaconMesh = new THREE.Mesh(beaconGeom, beaconMaterial);
    beaconMesh.position.set(0, 1.05, 0);
    headGroup.add(beaconMesh);

    // Ear Pods / Audio receptors
    const earGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 16);
    earGeom.rotateZ(Math.PI / 2);
    const leftEar = new THREE.Mesh(earGeom, accentMaterial);
    leftEar.position.set(-0.58, 0.05, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeom, accentMaterial);
    rightEar.position.set(0.58, 0.05, 0);
    headGroup.add(rightEar);

    // --- Robot Torso ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.3, 0);
    robotRoot.add(torsoGroup);

    // Chest Body
    const chestGeom = new THREE.CylinderGeometry(0.65, 0.45, 1.1, 32);
    const chestMesh = new THREE.Mesh(chestGeom, chassisMaterial);
    torsoGroup.add(chestMesh);

    // Chest Glowing Reactor Core
    const coreGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.05, 24);
    coreGeom.rotateX(Math.PI / 2);
    const coreMesh = new THREE.Mesh(coreGeom, coreGlowMaterial);
    coreMesh.position.set(0, 0.12, 0.52);
    torsoGroup.add(coreMesh);

    // Outer Ring for Reactor
    const coreRingGeom = new THREE.TorusGeometry(0.24, 0.025, 16, 32);
    const coreRingMesh = new THREE.Mesh(coreRingGeom, accentMaterial);
    coreRingMesh.position.set(0, 0.12, 0.52);
    torsoGroup.add(coreRingMesh);

    // Shoulders
    const shoulderGeom = new THREE.SphereGeometry(0.2, 16, 16);
    const leftShoulder = new THREE.Mesh(shoulderGeom, accentMaterial);
    leftShoulder.position.set(-0.75, 0.35, 0);
    torsoGroup.add(leftShoulder);

    const rightShoulder = new THREE.Mesh(shoulderGeom, accentMaterial);
    rightShoulder.position.set(0.75, 0.35, 0);
    torsoGroup.add(rightShoulder);

    // Upper Arms
    const armGeom = new THREE.CylinderGeometry(0.08, 0.07, 0.6, 16);
    const leftArm = new THREE.Mesh(armGeom, chassisMaterial);
    leftArm.position.set(-0.85, -0.05, 0);
    leftArm.rotation.z = 0.2;
    torsoGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeom, chassisMaterial);
    rightArm.position.set(0.85, -0.05, 0);
    rightArm.rotation.z = -0.2;
    torsoGroup.add(rightArm);

    // Floating Robotic Hands
    const handGeom = new THREE.SphereGeometry(0.1, 16, 16);
    const leftHand = new THREE.Mesh(handGeom, accentMaterial);
    leftHand.position.set(-0.95, -0.45, 0.1);
    torsoGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeom, accentMaterial);
    rightHand.position.set(0.95, -0.45, 0.1);
    torsoGroup.add(rightHand);

    // Holographic Orbital Rings
    const ring1Geom = new THREE.TorusGeometry(1.35, 0.015, 16, 64);
    const ring1 = new THREE.Mesh(ring1Geom, ringMaterial);
    ring1.rotation.x = Math.PI / 3;
    robotRoot.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(1.65, 0.012, 16, 64);
    const ring2 = new THREE.Mesh(ring2Geom, ringMaterial);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 6;
    robotRoot.add(ring2);

    // Particle Cloud around Robot
    const particleCount = 45;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 4;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    robotRoot.add(particleSystem);

    // --- Mouse & Touch Interaction ---
    const handlePointerMove = (e: MouseEvent) => {
      if (!enableInteraction) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      stateRef.current.mouse.targetX = Math.max(-1, Math.min(1, x));
      stateRef.current.mouse.targetY = Math.max(-1, Math.min(1, y));
    };

    window.addEventListener("mousemove", handlePointerMove);

    // --- Resize Handler ---
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 300;
      height = container.clientHeight || 300;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // --- Animation Loop ---
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const { mood: currentMood, isSpeaking: speaking, mouse } = stateRef.current;

      // Mouse Lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // 1. Floating Levitation
      robotRoot.position.y = Math.sin(elapsedTime * 1.8) * 0.12;

      // 2. Head Orientation (Tracking mouse + Mood effects)
      headGroup.rotation.y = mouse.x * 0.45;
      headGroup.rotation.x = -mouse.y * 0.3;

      if (currentMood === "thinking") {
        headGroup.rotation.z = Math.sin(elapsedTime * 3) * 0.12;
      } else {
        headGroup.rotation.z = 0;
      }

      // 3. Eyes & Blinking
      const blinkCycle = Math.sin(elapsedTime * 0.8);
      const isBlinking = blinkCycle > 0.96;
      leftEye.scale.y = isBlinking ? 0.1 : 1.0;
      rightEye.scale.y = isBlinking ? 0.1 : 1.0;

      // Color shifts based on state
      if (speaking) {
        // Vibrant pulsed cyan/pink voice frequency
        const voicePulse = Math.sin(elapsedTime * 12) * 0.5 + 0.5;
        eyeGlowMaterial.color.setHex(voicePulse > 0.5 ? 0x06b6d4 : 0xec4899);
        coreGlowMaterial.color.setHex(0xec4899);
        beaconMaterial.color.setHex(0xec4899);
        coreMesh.scale.setScalar(1 + voicePulse * 0.35);

        // Speaking hand gesture
        rightArm.rotation.z = -0.2 - Math.sin(elapsedTime * 8) * 0.25;
        rightHand.position.y = -0.45 + Math.sin(elapsedTime * 8) * 0.15;
      } else if (currentMood === "thinking") {
        eyeGlowMaterial.color.setHex(0xa855f7); // Purple thinking
        beaconMaterial.color.setHex(0xa855f7);
        coreGlowMaterial.color.setHex(0xa855f7);
        coreMesh.scale.setScalar(1 + Math.sin(elapsedTime * 4) * 0.15);
      } else {
        // Normal state: Cyan/Emerald
        eyeGlowMaterial.color.setHex(0x38bdf8);
        beaconMaterial.color.setHex(0x10b981);
        coreGlowMaterial.color.setHex(0x06b6d4);
        coreMesh.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.1);
        rightArm.rotation.z = -0.2;
        rightHand.position.y = -0.45;
      }

      // 4. Orbital Rings rotation
      ring1.rotation.z = elapsedTime * 0.25;
      ring2.rotation.z = -elapsedTime * 0.18;

      // 5. Particles slow spin
      particleSystem.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      // Dispose Three resources
      scene.clear();
      renderer.dispose();
    };
  }, [enableInteraction]);

  return (
    <div
      ref={mountRef}
      className={`relative flex items-center justify-center overflow-hidden select-none pointer-events-auto ${className}`}
    />
  );
};

