import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Particle {
  localX: number;
  localY: number;
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  size: number;
  depth: number;
  angle: number;
  trail: { x: number; y: number; alpha: number }[];
  sparkleTimer: number;
  huePhase: number;
  orbitAngle: number; // for orbital micro-animation
  orbitRadius: number;
  orbitSpeed: number;
}

export function initProfileParticles() {
  const canvas = document.getElementById('profile-particles-canvas') as HTMLCanvasElement;
  const originBox = document.getElementById('profile-origin-box');
  const solidImage = document.getElementById('profile-solid-image') as HTMLImageElement;

  if (!canvas || !originBox) return;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  const img = new Image();
  img.src = './profile.jpg';

  // Mouse tracking for magnetic interaction
  const mouse = { x: -9999, y: -9999 };
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  img.onload = () => {
    setTimeout(() => {
      const boxRect = originBox.getBoundingClientRect();
      const boxW = boxRect.width || 450;
      const boxH = boxRect.height || 600;

      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = boxW;
      tempCanvas.height = boxH;
      const tempCtx = tempCanvas.getContext('2d');
      if (!tempCtx) return;

      const scale = Math.max(boxW / img.width, boxH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (boxW / 2) - (drawW / 2);
      const offsetY = (boxH / 2) - (drawH / 2);

      tempCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const imageData = tempCtx.getImageData(0, 0, boxW, boxH);
      const pixels = imageData.data;

      const particles: Particle[] = [];
      const step = 4;

      const centerX = boxW / 2;
      const centerY = boxH / 2;

      for (let py = 0; py < boxH; py += step) {
        for (let px = 0; px < boxW; px += step) {
          const i = (py * boxW + px) * 4;
          const a = pixels[i + 3];

          if (a > 50) {
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];

            const dx = px - centerX;
            const dy = py - centerY;
            const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.6;
            const depth = 0.3 + Math.random() * 0.7;

            particles.push({
              localX: px,
              localY: py,
              x: 0,
              y: 0,
              r, g, b,
              size: step * 0.9,
              depth,
              angle,
              trail: [],
              sparkleTimer: Math.random() * 300,
              huePhase: Math.random() * Math.PI * 2,
              orbitAngle: Math.random() * Math.PI * 2,
              orbitRadius: 1 + Math.random() * 3,
              orbitSpeed: 0.02 + Math.random() * 0.04,
            });
          }
        }
      }

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      });

      // State: 0 = assembled, 1 = fully exploded
      const state = { progress: 0 };

      // Shockwave state
      const shockwave = {
        active: false,
        radius: 0,
        maxRadius: 0,
        opacity: 0,
        centerX: 0,
        centerY: 0,
        lastDirection: 0,
      };

      // Energy burst state (new innovation!)
      const energyBurst = {
        active: false,
        time: 0,
        lines: [] as { angle: number; length: number; speed: number; width: number }[],
      };

      // Main scroll animation — VERY FAST scrub for responsiveness
      gsap.to(state, {
        progress: 1,
        scrollTrigger: {
          trigger: "#hero",
          start: "10% top",
          end: "50% top",  // Highly compressed range — animation completes even faster
          scrub: 0.1,       // Instant responsiveness
          onUpdate: (self) => {
            const dir = self.direction;
            if (dir !== shockwave.lastDirection && state.progress > 0.08 && state.progress < 0.9) {
              const rect = originBox!.getBoundingClientRect();
              shockwave.active = true;
              shockwave.radius = 0;
              shockwave.maxRadius = Math.max(window.innerWidth, window.innerHeight) * 0.7;
              shockwave.opacity = 0.6;
              shockwave.centerX = rect.left + rect.width / 2;
              shockwave.centerY = rect.top + rect.height / 2;
              shockwave.lastDirection = dir;

              // Trigger energy burst lines on direction change
              energyBurst.active = true;
              energyBurst.time = 0;
              energyBurst.lines = [];
              for (let i = 0; i < 12; i++) {
                energyBurst.lines.push({
                  angle: (Math.PI * 2 / 12) * i + (Math.random() - 0.5) * 0.3,
                  length: 60 + Math.random() * 140,
                  speed: 8 + Math.random() * 12,
                  width: 1 + Math.random() * 2,
                });
              }
            }
          }
        }
      });

      // Pre-compute explosion targets — far off-screen
      const explosionTargets = particles.map(p => {
        const distance = Math.max(window.innerWidth, window.innerHeight) * (0.8 + Math.random() * 0.8);
        return {
          tx: (window.innerWidth / 2) + Math.cos(p.angle) * distance * p.depth,
          ty: (window.innerHeight / 2) + Math.sin(p.angle) * distance * p.depth,
        };
      });

      let lastProgress = 0;
      let frameCount = 0;

      function render() {
        ctx!.clearRect(0, 0, canvas.width, canvas.height);

        const progress = state.progress;

        // Control solid image opacity — faster fade
        if (solidImage) {
          const imgOpacity = Math.max(0, 1 - (progress / 0.12));
          solidImage.style.opacity = String(imgOpacity);
        }

        // Canvas hidden when no particles visible
        if (progress < 0.02) {
          canvas.style.opacity = '0';
          lastProgress = progress;
          requestAnimationFrame(render);
          return;
        }
        if (progress > 0.88) {
          canvas.style.opacity = '0';
          lastProgress = progress;
          requestAnimationFrame(render);
          return;
        }

        // Smooth canvas fade transitions
        if (progress < 0.10) {
          canvas.style.opacity = String((progress - 0.02) / 0.08);
        } else if (progress > 0.70) {
          canvas.style.opacity = String(Math.max(0, (0.88 - progress) / 0.18));
        } else {
          canvas.style.opacity = '1';
        }

        const currentRect = originBox!.getBoundingClientRect();
        const deltaProgress = progress - lastProgress;
        const isMoving = Math.abs(deltaProgress) > 0.0003;

        frameCount++;

        // ===== SHOCKWAVE (much faster expansion) =====
        if (shockwave.active) {
          shockwave.radius += 50; // Increased speed dramatically
          shockwave.opacity *= 0.92;

          if (shockwave.radius < shockwave.maxRadius && shockwave.opacity > 0.01) {
            ctx!.beginPath();
            ctx!.arc(shockwave.centerX, shockwave.centerY, shockwave.radius, 0, Math.PI * 2);
            ctx!.strokeStyle = `rgba(100, 180, 255, ${shockwave.opacity})`;
            ctx!.lineWidth = 2 + (1 - shockwave.radius / shockwave.maxRadius) * 8;
            ctx!.shadowColor = 'rgba(59, 130, 246, 0.7)';
            ctx!.shadowBlur = 20;
            ctx!.stroke();
            ctx!.shadowBlur = 0;

            // Inner ring
            ctx!.beginPath();
            ctx!.arc(shockwave.centerX, shockwave.centerY, shockwave.radius * 0.90, 0, Math.PI * 2);
            ctx!.strokeStyle = `rgba(139, 92, 246, ${shockwave.opacity * 0.5})`;
            ctx!.lineWidth = 2;
            ctx!.stroke();
          } else {
            shockwave.active = false;
          }
        }

        // ===== ENERGY BURST LINES (new innovation!) =====
        if (energyBurst.active) {
          energyBurst.time++;
          const burstCx = currentRect.left + currentRect.width / 2;
          const burstCy = currentRect.top + currentRect.height / 2;
          const burstAlpha = Math.max(0, 1 - energyBurst.time / 25);

          if (burstAlpha > 0.01) {
            for (const line of energyBurst.lines) {
              const startDist = energyBurst.time * line.speed;
              const endDist = startDist + line.length;
              const x1 = burstCx + Math.cos(line.angle) * startDist;
              const y1 = burstCy + Math.sin(line.angle) * startDist;
              const x2 = burstCx + Math.cos(line.angle) * endDist;
              const y2 = burstCy + Math.sin(line.angle) * endDist;

              ctx!.beginPath();
              ctx!.moveTo(x1, y1);
              ctx!.lineTo(x2, y2);
              ctx!.strokeStyle = `rgba(180, 220, 255, ${burstAlpha * 0.7})`;
              ctx!.lineWidth = line.width;
              ctx!.shadowColor = `rgba(100, 180, 255, ${burstAlpha * 0.5})`;
              ctx!.shadowBlur = 8;
              ctx!.stroke();
              ctx!.shadowBlur = 0;
            }
          } else {
            energyBurst.active = false;
          }
        }

        // ===== PARTICLES =====
        // Faster movement range: 3% to 65% of progress
        const moveProgress = Math.min(1, Math.max(0, (progress - 0.03) / 0.62));
        const easedMove = easeOutExpo(moveProgress); // Explosive ease — fast start

        // Particle visibility: fade in 2-8%, fade out 68-86%
        const particleFadeIn = Math.min(1, (progress - 0.02) / 0.06);
        const particleFadeOut = Math.max(0, (0.86 - progress) / 0.18);
        const globalParticleAlpha = Math.min(particleFadeIn, particleFadeOut);

        if (globalParticleAlpha <= 0.01) {
          lastProgress = progress;
          requestAnimationFrame(render);
          return;
        }

        for (let idx = 0; idx < particles.length; idx++) {
          const p = particles[idx];
          const target = explosionTargets[idx];

          const assembledX = currentRect.left + p.localX;
          const assembledY = currentRect.top + p.localY;

          // Fast depth-staggered movement
          const depthMove = Math.min(1, Math.max(0, easedMove * (1.2 + p.depth * 0.3) - p.depth * 0.1));

          let renderX = assembledX + (target.tx - assembledX) * depthMove;
          let renderY = assembledY + (target.ty - assembledY) * depthMove;

          // ===== ORBITAL MICRO-ANIMATION (new!) =====
          // Particles gently orbit around their position when mid-flight
          if (depthMove > 0.05 && depthMove < 0.95) {
            p.orbitAngle += p.orbitSpeed;
            renderX += Math.cos(p.orbitAngle) * p.orbitRadius * depthMove;
            renderY += Math.sin(p.orbitAngle) * p.orbitRadius * depthMove;
          }

          // ===== MOUSE REPULSION =====
          if (progress > 0.08 && progress < 0.78) {
            const mdx = renderX - mouse.x;
            const mdy = renderY - mouse.y;
            const mouseDist = Math.sqrt(mdx * mdx + mdy * mdy);

            if (mouseDist < 120) {
              const repelForce = (1 - mouseDist / 120) * 25 * globalParticleAlpha;
              renderX += (mdx / mouseDist) * repelForce;
              renderY += (mdy / mouseDist) * repelForce;
            }
          }

          p.x = renderX;
          p.y = renderY;

          // ===== TRAILS =====
          if (isMoving && globalParticleAlpha > 0.1 && (idx % 3 === 0)) {
            p.trail.push({ x: renderX, y: renderY, alpha: 0.35 });
            if (p.trail.length > 3) p.trail.shift();
          }
          for (let ti = p.trail.length - 1; ti >= 0; ti--) {
            p.trail[ti].alpha *= 0.85;
            if (p.trail[ti].alpha < 0.02) {
              p.trail.splice(ti, 1);
            }
          }

          // Draw trails
          for (let ti = 0; ti < p.trail.length; ti++) {
            const t = p.trail[ti];
            const trailAlpha = t.alpha * globalParticleAlpha;
            if (trailAlpha > 0.015) {
              ctx!.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${trailAlpha})`;
              ctx!.beginPath();
              ctx!.arc(t.x, t.y, p.size * 0.5, 0, Math.PI * 2);
              ctx!.fill();
            }
          }

          // ===== CHROMATIC HUE SHIFT =====
          const hueShift = Math.sin(frameCount * 0.02 + p.huePhase) * 18 * globalParticleAlpha;
          const sr = Math.min(255, Math.max(0, p.r + hueShift));
          const sg = Math.min(255, Math.max(0, p.g - hueShift * 0.4));
          const sb = Math.min(255, Math.max(0, p.b + hueShift * 0.7));

          // ===== SPARKLE =====
          p.sparkleTimer--;
          let particleAlpha = globalParticleAlpha;
          let renderSize = p.size * (1 + depthMove * p.depth * 0.4);

          if (p.sparkleTimer <= 0 && globalParticleAlpha > 0.15) {
            particleAlpha = Math.min(1, particleAlpha + 0.5);
            renderSize *= 1.8;
            p.sparkleTimer = 100 + Math.random() * 250; // Faster sparkle cycle

            // Sparkle glow
            ctx!.fillStyle = `rgba(255, 255, 255, ${0.35 * globalParticleAlpha})`;
            ctx!.beginPath();
            ctx!.arc(renderX, renderY, renderSize * 2.5, 0, Math.PI * 2);
            ctx!.fill();
          }

          // ===== MAIN PARTICLE =====
          if (particleAlpha > 0.01) {
            ctx!.fillStyle = `rgba(${sr | 0}, ${sg | 0}, ${sb | 0}, ${particleAlpha})`;
            ctx!.beginPath();
            ctx!.arc(renderX, renderY, renderSize, 0, Math.PI * 2);
            ctx!.fill();
          }
        }

        // ===== CONVERGENCE GLOW when assembling =====
        if (deltaProgress < -0.0003 && progress > 0.03 && progress < 0.4) {
          const glowIntensity = (1 - progress * 2) * 0.3;
          if (glowIntensity > 0.01) {
            const gcx = currentRect.left + currentRect.width / 2;
            const gcy = currentRect.top + currentRect.height / 2;
            const glowRadius = currentRect.width * 0.55;

            const assembleGlow = ctx!.createRadialGradient(gcx, gcy, 0, gcx, gcy, glowRadius);
            assembleGlow.addColorStop(0, `rgba(59, 130, 246, ${glowIntensity})`);
            assembleGlow.addColorStop(0.4, `rgba(139, 92, 246, ${glowIntensity * 0.5})`);
            assembleGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx!.fillStyle = assembleGlow;
            ctx!.beginPath();
            ctx!.arc(gcx, gcy, glowRadius, 0, Math.PI * 2);
            ctx!.fill();
          }
        }

        // ===== ENERGY RING PULSE (new innovation!) =====
        // Rotating energy ring that appears when particles are mid-flight
        if (progress > 0.15 && progress < 0.6) {
          const ringAlpha = Math.sin(progress * Math.PI / 0.6) * 0.15;
          if (ringAlpha > 0.01) {
            const rcx = currentRect.left + currentRect.width / 2;
            const rcy = currentRect.top + currentRect.height / 2;
            const ringRadius = 40 + progress * 200;
            const ringRotation = frameCount * 0.03;

            // Draw dashed rotating ring
            ctx!.save();
            ctx!.translate(rcx, rcy);
            ctx!.rotate(ringRotation);
            ctx!.beginPath();
            const segments = 8;
            for (let s = 0; s < segments; s++) {
              const startA = (Math.PI * 2 / segments) * s;
              const endA = startA + (Math.PI / segments) * 0.7;
              ctx!.arc(0, 0, ringRadius, startA, endA);
              ctx!.moveTo(
                Math.cos(endA + 0.1) * ringRadius,
                Math.sin(endA + 0.1) * ringRadius
              );
            }
            ctx!.strokeStyle = `rgba(100, 180, 255, ${ringAlpha})`;
            ctx!.lineWidth = 1.5;
            ctx!.shadowColor = `rgba(59, 130, 246, ${ringAlpha})`;
            ctx!.shadowBlur = 10;
            ctx!.stroke();
            ctx!.shadowBlur = 0;
            ctx!.restore();
          }
        }

        lastProgress = progress;
        requestAnimationFrame(render);
      }

      render();
    }, 150);
  };
}

// Explosive ease: fast at start, eases out toward end
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}
