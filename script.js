// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    mouseMultiplier: 1,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// GSAP Initialization
gsap.registerPlugin(ScrollTrigger);

// Hero Reveal Sequence
window.addEventListener('load', () => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    tl.to(".hero-label", { opacity: 1, y: 0, duration: 1, delay: 0.5 })
      .to(".hero-title", { opacity: 1, y: 0, stagger: 0.2, duration: 1.5 }, "-=0.8")
      .to(".hero-desc", { opacity: 1, y: 0, duration: 1 }, "-=1.2")
      .to(".hero-btns", { opacity: 1, y: 0, duration: 1 }, "-=1")
      .to("#main-nav", { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }, "-=0.5");
      
    // UI - Smooth Navigation Logic
    const smoothNav = (btnId, targetId) => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                lenis.scrollTo(targetId, { 
                    duration: 1.5, 
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) 
                });
            });
        }
    };
    
    smoothNav('hero-join-btn', '#arsenal');
    smoothNav('ignition-join-btn', '#arsenal');
    smoothNav('nav-enroll-btn', '#arsenal');
      
    // Parallax Background Layers Initialization
    gsap.to(".layer-1", { y: -100, scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".layer-2", { y: 150, scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".layer-3", { y: -50, scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
});

// Parallax Background Pointer Tracking (Subtle)
document.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 1024) return;
    const { clientX, clientY } = e;
    const xPos = (clientX / window.innerWidth - 0.5) * 2;
    const yPos = (clientY / window.innerHeight - 0.5) * 2;
    
    gsap.to(".layer-1", { x: xPos * 8, y: yPos * 8, duration: 2, ease: "power2.out", overwrite: "auto" });
    gsap.to(".layer-2", { x: -xPos * 15, y: -yPos * 15, duration: 2, ease: "power2.out", overwrite: "auto" });
    gsap.to(".layer-3", { x: xPos * 3, y: yPos * 3, duration: 2, ease: "power2.out", overwrite: "auto" });
});

// Section 2: Transformation Split Reveal (Desktop Only Pinning)
let mm = gsap.matchMedia();

mm.add("(min-width: 769px)", () => {
    gsap.timeline({
        scrollTrigger: {
            trigger: "#transformation",
            start: "top top",
            end: "+=150%",
            scrub: 1,
            pin: true,
            anticipatePin: 1
        }
    })
    .from("#legacy-panel", { xPercent: -20, opacity: 0, duration: 1 })
    .from("#evolution-panel", { xPercent: 20, opacity: 0, duration: 1 }, "-=1")
    .from("#split-line", { scaleY: 0, duration: 1, ease: "power4.inOut" }, "-=1")
    .to("#legacy-panel", { opacity: 0.1, duration: 0.5 }, "+=0.2")
    .to("#evolution-panel", { scale: 1.05, duration: 0.5 }, "-=0.5");
});

mm.add("(max-width: 768px)", () => {
    // Mobile Reveal (No pinning)
    gsap.from(".transform-panel-inner", {
        scrollTrigger: {
            trigger: "#transformation",
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out"
    });
});

// Section 3: Bento Grid Reveals
gsap.utils.toArray(".bento-card").forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 60,
        duration: 1,
        delay: i * 0.1,
        ease: "power3.out"
    });
});

// Section 4: Timeline Progression
const timelineItems = gsap.utils.toArray(".timeline-item");
timelineItems.forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: i % 2 === 0 ? -100 : 100,
        duration: 1.2,
        ease: "power4.out"
    });
    
    // Dot animation
    gsap.from(item.querySelector(".timeline-dot"), {
        scrollTrigger: {
            trigger: item,
            start: "top 80%"
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        delay: 0.5
    });
});

// Methodology Section: Pin Left Aside Only (Desktop)
let mmMethod = gsap.matchMedia();
mmMethod.add("(min-width: 769px)", () => {
    ScrollTrigger.create({
        trigger: "#methodology",
        start: "top top",
        end: "bottom bottom", 
        pin: "#methodology aside",
        pinSpacing: false,
        scrub: true
    });
});

// Methodology Card Reveals (Self-triggering within the scroll)
gsap.utils.toArray(".method-card").forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            containerAnimation: undefined, // Standard scroll trigger
            start: "top 95%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: 20,
        duration: 0.6,
        ease: "power2.out"
    });
});

// Testimonial Stack Reveal
gsap.from(".perspective-1000", {
    scrollTrigger: {
        trigger: "#testimonials",
        start: "top 70%"
    },
    opacity: 0,
    z: -100,
    duration: 1.5,
    ease: "power3.out"
});

// Ignition CTA Fade
gsap.from("#ignition-cta h2", {
    scrollTrigger: {
        trigger: "#ignition-cta",
        start: "top 80%"
    },
    opacity: 0,
    y: 80,
    duration: 1.2,
    ease: "power3.out"
});

// Progress Scrubber & Nav State
lenis.on('scroll', ({ scroll, limit, progress }) => {
    gsap.to(".scrubber-bar", { width: `${progress * 100}%`, duration: 0.1, overwrite: true });
    
    // Header Blur Toggle
    if (scroll > 100) {
        document.querySelector("#main-nav").classList.add("glass");
        document.querySelector("#main-nav").classList.remove("py-6");
        document.querySelector("#main-nav").classList.add("py-4");
    } else {
        document.querySelector("#main-nav").classList.remove("glass");
        document.querySelector("#main-nav").classList.add("py-6");
        document.querySelector("#main-nav").classList.remove("py-4");
    }
});

// Particles.js for Cinematic Fire Embers
if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 25, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#ff6b00" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
            "size": { "value": 2, "random": true, "anim": { "enable": false, "speed": 40, "size_min": 0.1, "sync": false } },
            "line_linked": { "enable": false },
            "move": { "enable": true, "speed": 1.5, "direction": "top", "random": true, "straight": false, "out_mode": "out", "bounce": false, "attract": { "enable": false, "rotateX": 600, "rotateY": 1200 } }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": false }, "onclick": { "enable": false }, "resize": true }
        },
        "retina_detect": true
    });
}

// Logo Glitch Hover Effect
const logo = document.querySelector('.logo-glitch');
if (logo) {
    logo.addEventListener('mouseenter', () => {
        gsap.to(logo, { skewX: 15, duration: 0.1, repeat: 5, yoyo: true });
    });
    logo.addEventListener('mouseleave', () => {
        gsap.to(logo, { skewX: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    });
}

// --- Obsidian Archive: Testimonial Rotation ---
const testimonialContainer = document.getElementById('testimonial-container');
const nextBtn = document.getElementById('next-testimonial');
const prevBtn = document.getElementById('prev-testimonial');

if (testimonialContainer && nextBtn && prevBtn) {
    let testimonials = Array.from(document.querySelectorAll('.testimonial-card'));
    let isAnimating = false;
    
    function updateStack(instant = false) {
        testimonials.forEach((card, i) => {
            const isMobile = window.innerWidth < 768;
            let zIndex = 30 - i;
            let yOffset = i * (isMobile ? 8 : 24);
            let scale = 1 - (i * (isMobile ? 0.03 : 0.05));
            let opacity = 1 - (i * 0.4);
            
            // If the card is currently swiping out, don't override its animation
            if (card.classList.contains('swiping-out')) return;

            if (instant) {
                gsap.set(card, { 
                    y: yOffset, 
                    scale: scale, 
                    opacity: opacity, 
                    zIndex: zIndex,
                    x: 0,
                    rotation: 0
                });
            } else {
                gsap.to(card, { 
                    y: yOffset, 
                    scale: scale, 
                    opacity: opacity, 
                    zIndex: zIndex,
                    x: 0,
                    rotation: 0,
                    duration: 0.7,
                    ease: "power3.inOut" 
                });
            }
        });
    }

    // Initial positioning
    updateStack(true);

    function swipeNext() {
        if (isAnimating) return;
        isAnimating = true;
        
        const topCard = testimonials[0];
        topCard.classList.add('swiping-out');
        
        // 1. Move the cards in the array immediately
        testimonials.push(testimonials.shift());
        
        // 2. Animate the others to their new positions IMMEDIATELY
        updateStack();
        
        // 3. Simultaneously swipe the top card out
        gsap.to(topCard, {
            x: window.innerWidth > 768 ? 600 : window.innerWidth * 0.8,
            opacity: 0,
            rotation: 20,
            duration: 0.7,
            ease: "power3.inOut",
            onComplete: () => {
                topCard.classList.remove('swiping-out');
                // Quietly reset the swiped card to the back of the stack
                gsap.set(topCard, { x: 0, rotation: 0, y: 60, scale: 0.8, opacity: 0 });
                // One final refresh to ensure z-index and styles are perfect for the new back card
                updateStack(true);
                setTimeout(() => { isAnimating = false; }, 100);
            }
        });
    }

    function swipePrev() {
        if (isAnimating) return;
        isAnimating = true;
        
        const backCard = testimonials[testimonials.length - 1];
        backCard.classList.add('swiping-out');
        
        // Prepare back card to swipe in from left
        gsap.set(backCard, { x: -600, opacity: 0, rotation: -20, zIndex: 40 });
        
        testimonials.unshift(testimonials.pop());
        
        // Animate others back
        updateStack();
        
        // Swipe back card into front
        gsap.to(backCard, {
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.7,
            ease: "power3.inOut",
            onComplete: () => {
                backCard.classList.remove('swiping-out');
                updateStack(true);
                setTimeout(() => { isAnimating = false; }, 100);
            }
        });
    }

    nextBtn.addEventListener('click', swipeNext);
    prevBtn.addEventListener('click', swipePrev);

    // Keyboard Support
    window.addEventListener('keydown', (e) => {
        const rect = testimonialContainer.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            if (e.key === 'ArrowRight') swipeNext();
            if (e.key === 'ArrowLeft') swipePrev();
        }
    });
}

// --- Ignition CTA: Countdown Timer ---
function updateCountdown() {
    const targetDate = new Date('July 15, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        clearInterval(timerInterval);
        return;
    }

    const units = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((diff % (1000 * 60)) / 1000)
    };

    Object.keys(units).forEach(unit => {
        const value = units[unit].toString().padStart(2, '0');
        const tens = document.getElementById(`${unit}-tens`);
        const ones = document.getElementById(`${unit}-ones`);
        if (tens && ones) {
            tens.textContent = value[0];
            ones.textContent = value[1];
        }
    });

    // Blink effect for colons
    const colons = document.querySelectorAll('.countdown-container [id^="timer-colon"]');
    colons.forEach(colon => {
        colon.style.opacity = (units.secs % 2 === 0) ? "1" : "0.3";
    });
}

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();
