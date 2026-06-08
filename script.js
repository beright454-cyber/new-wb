// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. Lenis Smooth Scroll Setup
// ==========================================
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// ==========================================
// 2. Custom Cursor Logic
// ==========================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const hoverTargets = document.querySelectorAll('.hover-target');

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot follows instantly
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});

// Smooth outline follow
function animateCursor() {
    let distX = mouseX - outlineX;
    let distY = mouseY - outlineY;
    
    outlineX = outlineX + (distX * 0.15);
    outlineY = outlineY + (distY * 0.15);
    
    cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover Effects
hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ==========================================
// 3. Magnetic Button Physics
// ==========================================
const magneticBtns = document.querySelectorAll('.magnetic-btn');

magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const h = rect.width / 2;
        const v = rect.height / 2;
        
        const x = e.clientX - rect.left - h;
        const y = e.clientY - rect.top - v;
        
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.4,
            ease: "power2.out"
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: "elastic.out(1, 0.3)"
        });
    });
});

// ==========================================
// 4. Three.js Digital Galaxy Background
// ==========================================
const canvas = document.querySelector('#webgl-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create Particle System
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1500;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    // Spread particles to look like an expansive galaxy/mesh
    posArray[i] = (Math.random() - 0.5) * 15;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Custom Shader Material for glowing dots
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.015,
    color: '#00f3ff',
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

camera.position.z = 3;

// Mouse Interaction for 3D Background
let mouseX3D = 0;
let mouseY3D = 0;

document.addEventListener('mousemove', (event) => {
    mouseX3D = event.clientX / window.innerWidth - 0.5;
    mouseY3D = event.clientY / window.innerHeight - 0.5;
});

// 3D Animation Loop
const clock = new THREE.Clock();

function animate3D() {
    const elapsedTime = clock.getElapsedTime();
    
    // Slow rotation
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // Mouse parallax effect
    particlesMesh.rotation.x += mouseY3D * 0.1;
    particlesMesh.rotation.y += mouseX3D * 0.1;

    renderer.render(scene, camera);
    requestAnimationFrame(animate3D);
}
animate3D();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 5. GSAP Cinematic Animations & Loader
// ==========================================

// Loader Exit Sequence
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    tl.to('#loader', {
        yPercent: -100,
        duration: 1.2,
        ease: "expo.inOut",
        delay: 1.5 // Let user see the init text
    })
    .from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
    }, "-=0.5")
    .from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=0.8")
    .from('.hero-cta', {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
    }, "-=0.6")
    .from('nav', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=1");
});

// Horizontal Scroll Showcase
const showcaseSection = document.querySelector('#showcase');
const scrollContainer = document.querySelector('.horizontal-scroll-container');

gsap.to(scrollContainer, {
    x: () => -(scrollContainer.scrollWidth - window.innerWidth + 100) + "px",
    ease: "none",
    scrollTrigger: {
        trigger: showcaseSection,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => "+=" + scrollContainer.scrollWidth,
        invalidateOnRefresh: true
    }
});

// Text Reveal on Scroll
gsap.utils.toArray('.reveal-text').forEach(text => {
    gsap.from(text, {
        scrollTrigger: {
            trigger: text,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// ==========================================
// 6. Vanilla 3D Tilt Effect for Services Cards
// ==========================================
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        card.style.transition = 'transform 0.5s ease';
    });
    
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none'; // Remove transition for smooth immediate tracking
    });
});