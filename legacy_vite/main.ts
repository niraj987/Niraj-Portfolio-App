import './style.css';
import { initThreeScene } from './threeScene';
import cvData from './data.json';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Matter from 'matter-js';

gsap.registerPlugin(ScrollTrigger);

// Initialize 3D Scene
initThreeScene();

// Dynamic Color AI
function initTimeBasedTheming() {
  let primary, secondary, bg;

  // Default pure black background to preserve extreme contrast for the 3D particles
  primary = "#3b82f6";
  secondary = "#8b5cf6";
  bg = "#000000";

  document.documentElement.style.setProperty('--color-primary', primary);
  document.documentElement.style.setProperty('--color-secondary', secondary);
  document.documentElement.style.setProperty('--color-dark-bg', bg);
  document.body.style.backgroundColor = bg;
}

// Populate DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  initTimeBasedTheming();
  initScrollProgress();
  initAIChat();
  setupRadialMenu();
  setupRadialMenu();

  // Add Custom Cursor Element
  const cursorGlow = document.createElement('div');
  cursorGlow.classList.add('cursor-glow');
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    gsap.to(cursorGlow, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // Current Year for Footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear().toString();

  // Populate Hero Links
  const emailLink = document.getElementById('email-link') as HTMLAnchorElement;
  if (emailLink) emailLink.href = `mailto:${cvData.personal.email}`;

  const linkedinLink = document.getElementById('linkedin-link') as HTMLAnchorElement;
  if (linkedinLink) linkedinLink.href = cvData.personal.linkedin;

  const githubLink = document.getElementById('github-link') as HTMLAnchorElement;
  if (githubLink) githubLink.href = cvData.personal.github;

  const contactLinkedinLink = document.getElementById('contact-linkedin-link') as HTMLAnchorElement;
  if (contactLinkedinLink) contactLinkedinLink.href = cvData.personal.linkedin;

  const contactGithubLink = document.getElementById('contact-github-link') as HTMLAnchorElement;
  if (contactGithubLink) contactGithubLink.href = cvData.personal.github;

  // Populate About with Typewriter effect
  const aboutText = document.getElementById('about-text');
  if (aboutText) {
    aboutText.style.whiteSpace = 'pre-line';
    const fullText = cvData.summary;
    aboutText.innerHTML = '<span id="typewriter-content"></span><span class="animate-pulse border-r-2 border-primary ml-1 h-5 inline-block align-middle"></span>';
    
    ScrollTrigger.create({
      trigger: '#about',
      start: 'top 85%',
      once: true,
      onEnter: () => {
        let i = 0;
        const contentSpan = document.getElementById('typewriter-content');
        if (!contentSpan) return;
        
        const typeInterval = setInterval(() => {
          if (i < fullText.length) {
            contentSpan.textContent += fullText.charAt(i);
            i++;
          } else {
            clearInterval(typeInterval);
            // Remove the blinking cursor after typing is finished
            const cursor = aboutText.querySelector('.animate-pulse');
            if (cursor) cursor.remove();
          }
        }, 5); // 5ms per character for a faster smooth typewriter effect
      }
    });
  }

  // Populate Skills (Moving Train)
  // Initialize Zero Gravity Skills
  const canvasElement = document.getElementById('matter-canvas');
  if (canvasElement) {
    initZeroGravitySkills(canvasElement);
  }

  // Populate Soft Skills (Moving Train marquee)
  const softSkillsContainer = document.getElementById('soft-skills-container');
  const renderSoftPill = (skill: string) => `<div class="glass-panel bento-card px-6 py-3 font-semibold text-secondary whitespace-nowrap shadow-[0_4px_15px_rgba(139,92,246,0.2)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 cursor-pointer portfolio-tilt flex-shrink-0 relative overflow-hidden">${skill}</div>`;
  if (softSkillsContainer && cvData.skills.softSkills) {
    const softSkills = cvData.skills.softSkills;
    softSkillsContainer.innerHTML = `
            ${softSkills.map(renderSoftPill).join('')}
            ${softSkills.map(renderSoftPill).join('')}
        `;
  }

  // Populate Achievements
  const achievementsContainer = document.getElementById('achievements-container');
  if (achievementsContainer && cvData.achievements) {
    achievementsContainer.innerHTML = cvData.achievements.map((ach: any) => `
          ${ach.link ? `<a href="${ach.link}" target="_blank" class="block relative group cursor-pointer pop-up-section">` : '<div class="block relative group pop-up-section">'}
          <div class="glass-panel bento-card p-8 border-t-4 border-t-secondary portfolio-tilt hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 relative overflow-hidden h-full w-full">
              <div class="absolute -right-4 -top-4 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/30 transition-colors duration-500"></div>
              <div class="flex items-center gap-3 mb-4 relative z-10">
                  <div class="p-3 bg-white/5 rounded-lg border border-white/10 text-secondary group-hover:bg-secondary/20 transition-colors">
                      <!-- Simple icon placeholder based on type -->
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                  </div>
                  <h3 class="text-xl font-bold text-white leading-tight group-hover:text-secondary transition-colors">${ach.title}</h3>
              </div>
              <p class="text-gray-400 text-sm leading-relaxed">${ach.description}</p>
              ${ach.link ? '<div class="mt-4 text-xs font-semibold text-secondary uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">View <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></div>' : ''}
          </div>
          ${ach.link ? `</a>` : '</div>'}
      `).join('');
  }

  // Populate Education
  const eduContainer = document.getElementById('education-container');
  if (eduContainer) {
    eduContainer.innerHTML = cvData.education.map(edu => `
            <div class="glass-panel bento-card p-8 border-l-4 border-l-primary edu-card-hover portfolio-tilt group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-500 relative overflow-hidden pop-up-section">
                <h3 class="text-xl font-bold text-white group-hover:text-primary transition-colors">${edu.degree}</h3>
                <p class="text-primary font-medium mb-2">${edu.institution}</p>
                <div class="flex justify-between text-sm text-gray-400">
                    <span>${edu.duration}</span>
                    <span class="font-semibold text-gray-300">${edu.score}</span>
                </div>
            </div>
        `).join('');
  }

  // Populate Training Timeline
  const trainingContainer = document.getElementById('training-timeline');
  if (trainingContainer && cvData.training) {
    trainingContainer.innerHTML = cvData.training.map(train => `
              <div class="glass-panel bento-card p-6 md:p-8 border border-white/10 hover:border-primary/50 transition-all duration-500 portfolio-tilt hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] relative overflow-hidden pop-up-section">
                  <h3 class="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">${train.title}</h3>
                  <h4 class="text-lg text-secondary font-semibold mb-2">${train.institution}</h4>
                  <p class="text-sm text-gray-400 mb-4 flex items-center gap-2">
                      <span class="inline-block w-2 h-2 rounded-full bg-blue-400"></span>
                      ${train.duration}
                  </p>
                  <p class="text-gray-300 mb-6 leading-relaxed bg-black/20 p-4 rounded-lg border border-white/5">
                      ${train.details}
                  </p>
                  
                  <h5 class="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Key Technologies Learned</h5>
                  <div class="flex flex-wrap gap-2">
                      ${train.skills.map(skill => `
                          <span class="px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 border border-white/10 rounded-lg text-sm text-blue-200 shadow-inner group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
                              ${skill}
                          </span>
                      `).join('')}
                  </div>
              </div>
          </div>
      `).join('');
  }

  // Populate Certificates
  const certsContainer = document.getElementById('certs-container');
  if (certsContainer) {
    certsContainer.innerHTML = cvData.certificates.map(cert => `
            <a href="${cert.link || '#'}" target="_blank" class="cert-card flex w-full bento-card glass-panel p-6 justify-between items-center hover:bg-white/5 transition-all duration-500 cursor-pointer group portfolio-tilt hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] mb-4 relative overflow-hidden pop-up-section">
                <div class="flex-1 relative z-10">
                    <h4 class="font-semibold text-gray-200 group-hover:text-white text-lg transition-colors">${cert.name}</h4>
                    <p class="text-sm text-primary mt-1">${cert.issuer}</p>
                </div>
                <div class="flex items-center gap-4">
                    <span class="text-xs text-gray-500 whitespace-nowrap">${cert.date}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </div>
            </a>
        `).join('');
  }

  // 3D Tilt Effect for Hero Bento Box
  const tiltElements = document.querySelectorAll('.portfolio-tilt');
  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e: any) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const xPct = (x / rect.width - 0.5) * 20; // max rotation degrees
      const yPct = (y / rect.height - 0.5) * -20;

      gsap.to(el, {
        rotationY: xPct,
        rotationX: yPct,
        transformPerspective: 1000,
        ease: "power1.out",
        duration: 0.5
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        rotationY: 0,
        rotationX: 0,
        ease: "power3.out",
        duration: 1
      });
    });
  });

  // Render CV Projects First (Row-Wise Layout)
  renderRowWiseProjects();

  // Fetch GitHub Projects (Optional add-on below, or disabled for focus on core projects)
  // fetchGithubProjects();

  // Intersection Observer for fade-in animations
  setupScrollAnimations();

  // Track Views
  trackVisitorViews();

  // Setup Admin Dashboard unlock
  setupAdminUnlock();

  // Setup Advanced GSAP Scroll Animations
  setupGSAPAnimations();
});

// Radial Menu Logic
function setupRadialMenu() {
  const toggleBtn = document.getElementById('radial-toggle');
  const items = document.querySelectorAll('.radial-item');
  const iconMenu = document.getElementById('radial-icon-menu');
  const iconClose = document.getElementById('radial-icon-close');

  let isOpen = false;
  const radius = 100; // Distance from center

  if (!toggleBtn || !items.length) return;

  toggleBtn.addEventListener('click', () => {
    isOpen = !isOpen;

    // Toggle standard icons
    if (iconMenu && iconClose) {
      if (isOpen) {
        iconMenu.style.opacity = '0';
        iconClose.style.opacity = '1';
        toggleBtn.style.transform = 'scale(1.1) rotate(90deg)';
      } else {
        iconMenu.style.opacity = '1';
        iconClose.style.opacity = '0';
        toggleBtn.style.transform = 'scale(1) rotate(0deg)';
      }
    }

    // Animate items radially
    items.forEach((item, index) => {
      // Calculate angle for a quarter circle (90 degrees / Math.PI / 2)
      // Base is 180 to 270 degrees in SVG coordinates so it opens up and left.
      // Math.PI = 180 deg. We want from PI to 1.5 * PI
      const angleStep = (Math.PI / 2) / (items.length - 1);
      const angle = Math.PI + (index * angleStep);

      const targetX = isOpen ? Math.cos(angle) * radius : 0;
      const targetY = isOpen ? Math.sin(angle) * radius : 0;

      gsap.to(item, {
        x: targetX,
        y: targetY,
        opacity: isOpen ? 1 : 0,
        scale: isOpen ? 1 : 0.5,
        duration: 0.5,
        ease: isOpen ? "back.out(1.5)" : "power2.in",
        delay: isOpen ? index * 0.05 : 0
      });

      // Toggle pointer events
      (item as HTMLElement).style.pointerEvents = isOpen ? 'auto' : 'none';
    });
  });
}

function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollPx = document.documentElement.scrollTop;
    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollLen = Math.ceil((scrollPx / winHeightPx) * 100);
    progressBar.style.width = scrollLen + '%';
  });
}

function initAIChat() {
  const toggleBtn = document.getElementById('ai-chat-toggle');
  const chatWindow = document.getElementById('ai-chat-window');
  const closeBtn = document.getElementById('close-chat-btn');
  const chatWidget = document.getElementById('ai-chat-widget');
  const sendBtn = document.getElementById('send-chat-btn');
  const chatInput = document.getElementById('chat-input') as HTMLInputElement;
  const messagesContainer = document.getElementById('chat-messages');

  if (!toggleBtn || !chatWindow || !closeBtn || !chatWidget || !sendBtn || !chatInput || !messagesContainer) return;

  // Show widget after scrolling down a bit
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      chatWidget.classList.add('is-visible');
    } else {
      chatWidget.classList.remove('is-visible');
      chatWindow.classList.remove('is-open');
    }
  });

  // Toggle chat window
  toggleBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('is-open');
    if (chatWindow.classList.contains('is-open')) {
      // Remove notification dot if present
      const dot = toggleBtn.querySelector('.bg-red-500');
      if (dot) dot.remove();
    }
  });

  closeBtn.addEventListener('click', () => {
    chatWindow.classList.remove('is-open');
  });

  // Handle messages
  const handleSend = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    // Add User Message
    addMessage(text, 'user');
    chatInput.value = '';

    // Mock AI Reply Generation
    setTimeout(() => {
      addMessage(generateAIReply(text.toLowerCase()), 'ai');
    }, 1000); // simulate 1s thinking time
  };

  sendBtn.addEventListener('click', handleSend);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  function addMessage(text: string, type: 'user' | 'ai') {
    const div = document.createElement('div');
    if (type === 'user') {
      div.className = "chat-bubble user-bubble bg-primary text-white p-2 rounded-lg rounded-tr-none self-end max-w-[85%] text-sm shadow-sm";
    } else {
      div.className = "chat-bubble ai-bubble bg-white/10 text-gray-200 p-2 rounded-lg rounded-tl-none self-start max-w-[85%] text-sm border border-white/5 shadow-sm";
    }
    div.textContent = text;
    messagesContainer?.appendChild(div);
    messagesContainer!.scrollTop = messagesContainer!.scrollHeight;
  }

  function generateAIReply(input: string): string {
    if (input.includes('skill') || input.includes('tech')) {
      return `I am proficient in languages like ${cvData.skills.languages.join(', ')}. My core skills involve ${cvData.skills.skills.join(', ')}. I also use tools like ${cvData.skills.tools.join(', ')} and ${cvData.skills.databases[0]}. For soft skills, I bring ${cvData.skills.softSkills.join(', ')}.`;
    } else if (input.includes('project') || input.includes('work') || input.includes('done')) {
      return `I have built several data science projects, including a ${cvData.projects[0].name}, ${cvData.projects[1].name}, and a ${cvData.projects[2].name}. You can check out all my project repositories on my GitHub here: https://github.com/niraj987`;
    } else if (input.includes('education') || input.includes('study') || input.includes('college')) {
      return `I am currently pursuing my B.Tech specializing in Data Science at ${cvData.education[0].institution}.`;
    } else if (input.includes('contact') || input.includes('email') || input.includes('hire') || input.includes('reach')) {
      return `You can reach me at ${cvData.personal.email} or connect on LinkedIn at ${cvData.personal.linkedin}.`;
    } else if (input.includes('who') || input.includes('about') || input.includes('background') || input.includes('what are you')) {
      return `I am a B.Tech student specializing in Data Science. I am passionate about transforming raw data into actionable, business-oriented insights that drive strategic decisions.`;
    } else if (input.includes('goal') || input.includes('want') || input.includes('future')) {
      return `My goal is to leverage data science, machine learning, and business intelligence tools to deliver logical, impactful solutions. I have a continuous learning mindset and am always growing my knowledge in big data, algorithms, and scalable processing.`;
    } else {
      return `I'm still learning, but I'm here to help! Ask me "who are you", "what are your skills", "what projects have you done", or "what do you want to do".`;
    }
  }
}

function setupGSAPAnimations() {
  // Kinetic Typography Hero Elements
  gsap.fromTo("#hero-title", { opacity: 0, scale: 0.5, rotationX: -30 }, { opacity: 1, scale: 1, rotationX: 0, duration: 1.5, ease: "back.out(1.5)" });
  gsap.fromTo("#hero-subtitle", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" });
  gsap.fromTo("#hero a", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1, delay: 0.8, stagger: 0.2, ease: "back.out(1.7)" });
  gsap.fromTo("#profile-solid-image", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2, delay: 0.5, ease: "power3.out" });

  // Premium Background Color Grading on Scroll (commented out to stay black)
  /*
  const baseBg = document.body.style.backgroundColor || "#000000";
  const sections = [
    { id: "#about", color: "#0f172a" },       
    { id: "#skills", color: "#1e1b4b" },      
    { id: "#projects", color: "#064e3b" },    
    { id: "#certificates", color: "#3b0764" },
    { id: "#education", color: baseBg }       
  ];

  sections.forEach((sec) => {
    if (document.querySelector(sec.id)) {
      gsap.to("body", {
        backgroundColor: sec.color,
        scrollTrigger: {
          trigger: sec.id,
          start: "top center",
          end: "bottom center",
          scrub: true
        }
      });
    }
  });
  */

  // Kinetic Typography for Section Headers
  gsap.utils.toArray('.kinetic-text').forEach((header: any) => {
    gsap.fromTo(header,
      { opacity: 0, scale: 0.8, rotationY: -15, y: 50 },
      {
        opacity: 1, scale: 1, rotationY: 0, y: 0, duration: 1.2, ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: header,
          start: "top 85%",
          scrub: 0.5 // Attach to scroll for kinetic effect
        }
      }
    );
  });

  // Sections growing from background
  gsap.utils.toArray('.pop-up-section').forEach((el: any) => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.5, z: -500 },
      {
        opacity: 1, scale: 1, z: 0, duration: 1.2, ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: el,
          start: "top 95%", // Trigger right as it comes into view at the bottom
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Paper Airplane animation
  const paperPlane = document.getElementById('paper-plane');
  if (paperPlane) {
    gsap.fromTo(paperPlane,
      { x: -100, y: 50, opacity: 0, scale: 0.8, rotation: 15 },
      {
        x: window.innerWidth + 100, 
        y: -150, 
        opacity: 1, 
        scale: 1.5, 
        rotation: -15, 
        duration: 3, 
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: "#training",
          start: "top 80%",
          end: "bottom top",
          scrub: 1
        }
      }
    );
  }

  // Glass Panels and Timeline Items 
  gsap.utils.toArray(['.glass-panel', '.training-item']).forEach((element: any) => {
    // Skip elements that are part of other specific animations (hero, dashboard, certs)
    if (element.closest('#hero') || element.closest('#dashboard-widget') || element.classList?.contains('cert-card')) return;

    gsap.fromTo(element,
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 90%" }
      }
    );
  });

  // Certificate Card pop-up from background effect
  gsap.utils.toArray('.cert-card').forEach((cert: any) => {
    gsap.fromTo(cert,
      { opacity: 0, scale: 0.5, z: -500, rotationX: 45, transformPerspective: 1000 },
      {
        opacity: 1, scale: 1, z: 0, rotationX: 0, duration: 1.5, ease: "back.out(1)",
        scrollTrigger: {
          trigger: cert,
          start: "top 95%", // Trigger right as it comes into view at the bottom
          toggleActions: "play none none reverse"
        }
      }
    );
  });

  // Dynamic Card Lighting (Spotlight Mouse Tracking)
  document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', (e: any) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      (card as HTMLElement).style.setProperty('--x', `${x}px`);
      (card as HTMLElement).style.setProperty('--y', `${y}px`);
    });
  });

  // Thank You Section Explosion
  const thankYouSec = document.getElementById('thank-you-section');
  if (thankYouSec) {
    gsap.to(thankYouSec, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)",
      scrollTrigger: {
        trigger: thankYouSec,
        start: "top 90%", // Trigger when it enters the bottom 10% of the screen
        toggleActions: "play none none reverse"
      }
    });

    // Animate the text letters combining
    const tyLetters = document.querySelectorAll('.ty-letter');
    if (tyLetters.length > 0) {
      gsap.fromTo(tyLetters, 
        { 
          opacity: 0, 
          x: () => (Math.random() - 0.5) * 800, 
          y: () => (Math.random() - 0.5) * 800, 
          rotationZ: () => (Math.random() - 0.5) * 720,
          scale: () => 1 + Math.random() * 2
        },
        { 
          opacity: 1, 
          x: 0, 
          y: 0, 
          rotationZ: 0, 
          scale: 1,
          duration: 1.5, 
          stagger: 0.05,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: thankYouSec,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }
}

function setupAdminUnlock() {
  let keySequence = '';
  const secretCode = 'admin';

  document.addEventListener('keydown', (e) => {
    keySequence += e.key.toLowerCase();
    // Keep only the last characters matching secret code length
    if (keySequence.length > secretCode.length) {
      keySequence = keySequence.substring(keySequence.length - secretCode.length);
    }

    if (keySequence === secretCode) {
      const dashboard = document.getElementById('dashboard-widget');
      if (dashboard) {
        dashboard.classList.remove('hidden');
        dashboard.classList.add('flex', 'flex-col');
        console.log("Admin Dashboard Unlocked");
      }
    }
  });
}

async function trackVisitorViews() {
  const counterEl = document.getElementById('view-counter');
  if (!counterEl) return;

  try {
    // We use counterapi.dev as a free hit counter
    const response = await fetch('https://api.counterapi.dev/v1/nirajportfolio/views/up');
    const data = await response.json();

    if (data && data.count) {
      // Animate number climbing
      let current = 0;
      const target = data.count + 12450; // Added base number for visual impact
      const increment = target / 50;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counterEl.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          counterEl.textContent = Math.floor(current).toLocaleString();
        }
      }, 30);
    }
  } catch (e) {
    console.error('Failed to fetch views', e);
    counterEl.textContent = "12,450"; // Fallback mock number
  }
}

function renderRowWiseProjects() {
  const projectsContainer = document.getElementById('projects-container');
  if (!projectsContainer) return;

  projectsContainer.innerHTML = cvData.projects.map((proj: any) => {

    // Placeholder image logic if no real screenshot exists yet
    const imgUrl = proj.image && proj.image.length > 5 ? proj.image : `https://picsum.photos/seed/${proj.name.replace(/\s/g, '')}/800/400`;

    const githubBtn = proj.github ? `<a href="${proj.github}" target="_blank" class="mt-4 inline-flex items-center gap-2 px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm font-semibold text-white transition-all shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_15px_rgba(255,255,255,0.1)] w-max">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
      View on GitHub
    </a>` : '';

    return `
      <div class="glass-panel bento-card flex flex-col overflow-hidden group hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-shadow duration-500 pop-up-section h-full">
          <!-- Screenshot Top -->
          <div class="w-full h-48 md:h-56 relative overflow-hidden bg-black/40 border-b border-white/10">
              <img src="${imgUrl}" alt="${proj.name} Screenshot" class="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700 ease-in-out">
              <div class="absolute inset-0 bg-gradient-to-t from-darkBg/90 to-transparent pointer-events-none"></div>
          </div>
          
          <!-- Text Content Bottom -->
          <div class="p-6 md:p-8 flex flex-col justify-between relative z-10 flex-1">
              <div>
                  <h3 class="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">${proj.name}</h3>
                  <div class="text-sm text-secondary mb-4 font-mono">${proj.date}</div>
                  <p class="text-gray-300 text-sm md:text-base leading-relaxed mb-6">${proj.description}</p>
              </div>
              
              <div class="mt-auto">
                  <div class="flex flex-wrap gap-2 mb-4">
                      ${proj.techStack.map((tech: string) => `<span class="px-2 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-semibold text-gray-300 backdrop-blur-sm shadow-inner">${tech}</span>`).join('')}
                  </div>
                  <div>${githubBtn}</div>
              </div>
          </div>
      </div>
    `;
  }).join('');
}

// Matter.js Zero Gravity Physics Engine Setup
function initZeroGravitySkills(container: HTMLElement) {
  const Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    MouseConstraint = Matter.MouseConstraint,
    Mouse = Matter.Mouse,
    Composite = Matter.Composite,
    Bodies = Matter.Bodies,
    Events = Matter.Events;

  // Create engine (Turn off normal gravity)
  const engine = Engine.create();
  engine.gravity.y = 0;
  engine.gravity.x = 0;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Create renderer
  const render = Render.create({
    element: container,
    engine: engine,
    options: {
      width: width,
      height: height,
      background: 'transparent',
      wireframes: false,
      pixelRatio: window.devicePixelRatio
    }
  });

  // Walls (Static bodies to bounce off of)
  const wallOptions = { isStatic: true, render: { visible: false }, restitution: 0.9 };
  const walls: any[] = [
    Bodies.rectangle(width / 2, -50, width, 100, wallOptions),    // Top
    Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions), // Bottom
    Bodies.rectangle(-50, height / 2, 100, height, wallOptions),  // Left
    Bodies.rectangle(width + 50, height / 2, 100, height, wallOptions) // Right
  ];

  // Combine all tech skills
  const techSkills = [
    ...cvData.skills.languages,
    ...cvData.skills.skills,
    ...cvData.skills.tools,
    ...cvData.skills.databases,
    ...(cvData.skills.frameworks || [])
  ];

  // Create pills (bodies)
  const skillBodies: any[] = [];
  const colors = ['#3b82f6', '#8b5cf6', '#0ea5e9', '#6366f1'];

  // We add a custom render plugin approach via native canvas context drawing in the 'afterRender' hook 
  // to draw text on the pills, since matter.js built-in wireframes don't natively render HTML text inside circles.

  techSkills.forEach((skill, i) => {
    // Randomize starting positions slightly towards center
    const x = width / 2 + (Math.random() - 0.5) * (width * 0.5);
    const y = height / 2 + (Math.random() - 0.5) * (height * 0.5);

    // Calculate dynamic radius based on text length to make it look like a pill/bubble
    // Note: We use circles for physics stability, but they will visually look like bubbles
    const radius = Math.max(30, skill.length * 4);

    const color = colors[i % colors.length];

    const body = Bodies.circle(x, y, radius, {
      restitution: 0.9,      // Very Bouncy
      friction: 0.001,       // Low friction
      frictionAir: 0.01,     // Low air resistance so they float
      render: {
        fillStyle: color,
        strokeStyle: '#ffffff',
        lineWidth: 1
      },
      label: skill // Store exact text for custom drawing later
    });

    // Give an initial random velocity push to get them floating
    Matter.Body.setVelocity(body, {
      x: (Math.random() - 0.5) * 5,
      y: (Math.random() - 0.5) * 5
    });

    skillBodies.push(body);
  });

  Composite.add(engine.world, [...walls, ...skillBodies]);

  // Add mouse control
  const mouse = Mouse.create(render.canvas);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false }
    }
  });

  Composite.add(engine.world, mouseConstraint);
  render.mouse = mouse;

  // Custom text rendering hook
  Events.on(render, 'afterRender', () => {
    const context = render.context;
    context.font = "bold 14px Inter";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#ffffff";

    skillBodies.forEach(body => {
      const { x, y } = body.position;
      // The canvas might be rotated, but we'll just draw the text right side up at the center
      context.fillText(body.label, x, y);

      // Re-apply random subtle forces occasionally to keep them floating around "zero gravity"
      if (Math.random() < 0.01) {
        Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * 0.005,
          y: (Math.random() - 0.5) * 0.005
        });
      }
    });
  });

  // Run the engine
  Render.run(render);
  const runner = Runner.create();
  Runner.run(runner, engine);

  // Handle Resize
  window.addEventListener('resize', () => {
    render.canvas.width = container.clientWidth;
    render.canvas.height = container.clientHeight;
    engine.world.bounds.max.x = container.clientWidth;
    engine.world.bounds.max.y = container.clientHeight;

    // Adjust right/bottom walls
    Matter.Body.setPosition(walls[1], { x: container.clientWidth / 2, y: container.clientHeight + 50 });
    Matter.Body.setPosition(walls[3], { x: container.clientWidth + 50, y: container.clientHeight / 2 });
  });
}



function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}
