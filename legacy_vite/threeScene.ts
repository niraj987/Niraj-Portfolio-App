import * as THREE from 'three';

export function initThreeScene() {
    const canvas = document.querySelector('#bg-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.001); // Darker tech fog

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 150;

    // Advanced Data Science Neural Network / Constellation View
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    // Scale particles based on screen size
    const particleCount = isMobile ? 150 : (isTablet ? 300 : 600); 
    const maxConnectionDistance = isMobile ? 50 : 60;

    const particles = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: THREE.Vector3[] = [];

    // Distinct Data Science colors (Neon Cyan and Purple)
    const colorCyan = new THREE.Color(0x00f0ff);
    const colorPurple = new THREE.Color(0x8b5cf6);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        // Spread nodes out over a large cube
        const x = (Math.random() - 0.5) * 400;
        const y = (Math.random() - 0.5) * 400;
        const z = (Math.random() - 0.5) * 400;

        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = z;

        // Give them a faster, random velocity vector
        particleVelocities.push(new THREE.Vector3(
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5
        ));

        // Alternate colors
        const mixedColor = i % 2 === 0 ? colorCyan : colorPurple;
        particleColors[i * 3] = mixedColor.r;
        particleColors[i * 3 + 1] = mixedColor.g;
        particleColors[i * 3 + 2] = mixedColor.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Particle nodes
    const pMaterial = new THREE.PointsMaterial({
        size: isMobile ? 2.5 : 2.0, // slightly larger on mobile for visibility
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
    });
    const particleSystem = new THREE.Points(particles, pMaterial);
    scene.add(particleSystem);

    // Dynamic Connection Lines (Edges)
    const linesMaterial = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });

    // Create an empty geometry for lines that we will update every frame
    const linesGeometry = new THREE.BufferGeometry();
    const lineMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(lineMesh);

    // Realistic Shooting Stars
    const starCount = 8; // User requested 7-8 stars
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starVels: THREE.Vector3[] = [];
    
    // We'll use lines for the trails. For a fading effect, we use LineBasicMaterial with vertex colors.
    const trailGeo = new THREE.BufferGeometry();
    const trailPositions = new Float32Array(starCount * 6); 
    const trailColors = new Float32Array(starCount * 6); // 2 vertices per line, 3 color channels per vert

    const colorCyanRaw = new THREE.Color(0x00f0ff);
    const colorPurpleRaw = new THREE.Color(0x8b5cf6);

    for (let i = 0; i < starCount; i++) {
        // Distribute initial positions widely so they don't all appear at once
        // Spawn right side and top so they sweep diagonally down-left
        starPositions[i * 3] = Math.random() * 1200 - 300; // Spread across current view and far right
        starPositions[i * 3 + 1] = Math.random() * 800 - 200; // Spread across heights
        starPositions[i * 3 + 2] = (Math.random() - 0.5) * 600;

        starVels.push(new THREE.Vector3(
            -3 - Math.random() * 3, // slower left
            -2 - Math.random() * 2, // slower down
            Math.random() * 2 - 1
        ));

        // Assign colors for the trail (Head = bright, Tail = fades to dark)
        const isCyan = Math.random() > 0.5;
        const color = isCyan ? colorCyanRaw : colorPurpleRaw;
        
        // Tail vertex (dark/invisible)
        trailColors[i * 6] = 0;
        trailColors[i * 6 + 1] = 0;
        trailColors[i * 6 + 2] = 0;
        
        // Head vertex (matches theme)
        trailColors[i * 6 + 3] = color.r;
        trailColors[i * 6 + 4] = color.g;
        trailColors[i * 6 + 5] = color.b;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
    
    // Bright star heads matching background colors
    const starMat = new THREE.PointsMaterial({
        color: 0xffffff, // White core for brightness
        size: 3.5,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending
    });
    const starSystem = new THREE.Points(starGeo, starMat);
    scene.add(starSystem);

    const trailMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    const trailSystem = new THREE.LineSegments(trailGeo, trailMat);
    scene.add(trailSystem);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Main animation loop
    function animate() {
        requestAnimationFrame(animate);

        // Update particle positions
        const positions = particleSystem.geometry.attributes.position.array as Float32Array;

        // Arrays to hold the line start/end points
        const linePositions: number[] = [];

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] += particleVelocities[i].x;
            positions[i * 3 + 1] += particleVelocities[i].y;
            positions[i * 3 + 2] += particleVelocities[i].z;

            // Simple boundary bounce
            if (Math.abs(positions[i * 3]) > 200) particleVelocities[i].x *= -1;
            if (Math.abs(positions[i * 3 + 1]) > 200) particleVelocities[i].y *= -1;
            if (Math.abs(positions[i * 3 + 2]) > 200) particleVelocities[i].z *= -1;

            // Distance Check for connections (Restored complex O(N^2) web)
            for (let j = i + 1; j < particleCount; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distSq = dx * dx + dy * dy + dz * dz;

                if (distSq < maxConnectionDistance * maxConnectionDistance) {
                    linePositions.push(
                        positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                        positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                    );
                }
            }
        }

        particleSystem.geometry.attributes.position.needsUpdate = true;

        // Update lines
        linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

        // Update Realistic Shooting Stars
        const sPositions = starSystem.geometry.attributes.position.array as Float32Array;
        const tPositions = trailSystem.geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < starCount; i++) {
            // Long stretching tail (looks like a motion streak)
            // Increased multiplier since base velocity is much lower now
            const tailLengthMultiplier = 15.0; 
            tPositions[i * 6] = sPositions[i * 3] - starVels[i].x * tailLengthMultiplier;
            tPositions[i * 6 + 1] = sPositions[i * 3 + 1] - starVels[i].y * tailLengthMultiplier;
            tPositions[i * 6 + 2] = sPositions[i * 3 + 2] - starVels[i].z * tailLengthMultiplier;

            // Move head
            sPositions[i * 3] += starVels[i].x;
            sPositions[i * 3 + 1] += starVels[i].y;
            sPositions[i * 3 + 2] += starVels[i].z;

            // Update trail head to follow particle exactly
            tPositions[i * 6 + 3] = sPositions[i * 3];
            tPositions[i * 6 + 4] = sPositions[i * 3 + 1];
            tPositions[i * 6 + 5] = sPositions[i * 3 + 2];

            // Reset if out of bounds (left screen entirely)
            if (sPositions[i * 3] < -500 || sPositions[i * 3 + 1] < -400) {
                // Spawn on the top-right / right-edge with random heights to cover the whole webpage
                sPositions[i * 3] = 400 + Math.random() * 600; // Far right
                sPositions[i * 3 + 1] = -200 + Math.random() * 800; // Any vertical position
                sPositions[i * 3 + 2] = (Math.random() - 0.5) * 600;
                
                // Keep the velocity slow
                starVels[i].x = -3 - Math.random() * 3;
                starVels[i].y = -2 - Math.random() * 2;
            }
        }
        starSystem.geometry.attributes.position.needsUpdate = true;
        trailSystem.geometry.attributes.position.needsUpdate = true;

        // Scene rotation (faster)
        scene.rotation.y += 0.002;
        scene.rotation.x += 0.001;

        // Camera parallax effect via mouse
        camera.position.x += (mouseX * 20 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 20 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
