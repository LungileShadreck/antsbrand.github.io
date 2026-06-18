document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Ink Cursor Effect (from Fetus structure)
  const cursor = document.getElementById('ink-cursor');
  const numSpans = 20;
  
  // Create spans
  for (let i = 0; i < numSpans; i++) {
    const span = document.createElement('span');
    cursor.appendChild(span);
  }
  
  const spans = cursor.querySelectorAll('span');
  
  document.addEventListener('mousemove', (e) => {
    // Only animate cursor on non-touch devices
    if (window.innerWidth > 640) {
      spans.forEach((span, index) => {
        setTimeout(() => {
          // Centering the cursor (-7px offset for 14px width/height)
          span.style.transform = `translate(${e.clientX - 7}px, ${e.clientY - 7}px) scale(${1 - index * 0.05})`;
        }, index * 12);
      });
    }
  });

  // 2. Sound Toggle Logic
  const video = document.getElementById('bg-video');
  const soundToggle = document.getElementById('sound-toggle');
  
  soundToggle.addEventListener('click', () => {
    if (video.muted) {
      video.muted = false;
      soundToggle.classList.add('playing');
    } else {
      video.muted = true;
      soundToggle.classList.remove('playing');
    }
  });

  // 3. GSAP Animations (Premium, Luxury Feel)
  
  // Create a master timeline
  const tl = gsap.timeline();

  // Initial state setup for things we want to reveal
  gsap.set(".giant-logo", { scale: 1.1, opacity: 0 });
  gsap.set(".header > div", { y: -20, opacity: 0 });
  gsap.set(".sound-indicator", { y: 20, opacity: 0 });
  gsap.set(".sub-heading", { y: 20, opacity: 0 });
  gsap.set(".stacked-text span", { y: 40, opacity: 0 });
  gsap.set(".bg-video", { scale: 1.1 }); // Gentle video movement

  // Subtle video scale-down effect on load
  tl.to(".bg-video", {
    scale: 1,
    duration: 3,
    ease: "power2.out"
  }, 0);

  // Header fade in
  tl.to(".header > div", {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.2,
    ease: "power3.out"
  }, 0.5);

  // Massive logo reveal (masking effect handles visibility)
  tl.to(".giant-logo", {
    scale: 1,
    opacity: 1,
    duration: 2.5,
    ease: "power3.out"
  }, 0.8);

  // Sound indicator fade in
  tl.to(".sound-indicator", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power2.out"
  }, 1.5);

  // Sub-heading fade in
  tl.to(".sub-heading", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power2.out"
  }, 2);

  // Stacked text reveal (staggered from bottom to top or top to bottom)
  tl.to(".stacked-text span", {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.1,
    ease: "power4.out"
  }, 2.2);

});
