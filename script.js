/* ═══════════════════════════════════════════════════════════
   Siddhartha Ghosh — Portfolio Script
   All animations, interactions, and effects
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── AOS Init ─────────────────────────────────────────── */
AOS.init({ duration: 700, once: true, offset: 80, easing: 'ease-out-cubic' });

/* ─── Welcome Screen ────────────────────────────────────── */
const welcomeScreen = document.getElementById('welcomeScreen');
const swipeThumb = document.getElementById('swipeThumb');
const swipeTrack = swipeThumb.parentElement;
const mainContent = document.body;

// Hide main content initially
mainContent.style.overflow = 'hidden';

// Function to proceed to main site
function proceedToSite() {
  // Hide welcome screen
  welcomeScreen.classList.add('hide');
  
  // Show loader after welcome screen fades
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.display = 'flex';
      
      // Hide loader after animation
      setTimeout(() => {
        loader.classList.add('hide');
        mainContent.style.overflow = '';
      }, 1200);
    }
  }, 800);
}

// Swipe functionality
let isDragging = false;
let startX = 0;
let currentX = 0;
const trackWidth = swipeTrack.offsetWidth;
const thumbWidth = swipeThumb.offsetWidth;
const maxSwipe = trackWidth - thumbWidth - 8;

// Mouse events
swipeThumb.addEventListener('mousedown', startDrag);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', endDrag);

// Touch events
swipeThumb.addEventListener('touchstart', startDrag, { passive: false });
document.addEventListener('touchmove', drag, { passive: false });
document.addEventListener('touchend', endDrag);

function startDrag(e) {
  isDragging = true;
  swipeTrack.classList.add('swiping');
  startX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
  currentX = swipeThumb.offsetLeft;
  e.preventDefault();
}

function drag(e) {
  if (!isDragging) return;
  
  const clientX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
  const deltaX = clientX - startX;
  let newX = currentX + deltaX;
  
  // Constrain movement
  newX = Math.max(4, Math.min(newX, maxSwipe));
  
  // Update thumb position
  swipeThumb.style.left = newX + 'px';
  
  // Update progress bar
  const progress = ((newX - 4) / (maxSwipe - 4)) * 100;
  swipeTrack.style.setProperty('--swipe-progress', progress + '%');
  
  // Check if swiped to end
  if (newX >= maxSwipe - 10) {
    completSwipe();
  }
  
  e.preventDefault();
}

function endDrag() {
  if (!isDragging) return;
  isDragging = false;
  swipeTrack.classList.remove('swiping');
  
  // Reset if not completed
  const currentLeft = swipeThumb.offsetLeft;
  if (currentLeft < maxSwipe - 10) {
    swipeThumb.style.transition = 'left .3s ease';
    swipeThumb.style.left = '4px';
    swipeTrack.style.setProperty('--swipe-progress', '0%');
    
    setTimeout(() => {
      swipeThumb.style.transition = '';
    }, 300);
  }
}

function completSwipe() {
  isDragging = false;
  swipeTrack.classList.remove('swiping');
  swipeTrack.classList.add('success');
  
  // Animate to end
  swipeThumb.style.transition = 'left .3s ease';
  swipeThumb.style.left = maxSwipe + 'px';
  
  // Change icon to checkmark
  swipeThumb.innerHTML = '<i class="fas fa-check" style="font-size:1.5rem"></i>';
  
  // Proceed after animation
  setTimeout(proceedToSite, 500);
}

/* ─── Page Loader ───────────────────────────────────────── */
window.addEventListener('load', () => {
  // Keep welcome screen visible on load
  const loader = document.getElementById('loader');
  if (loader) loader.style.display = 'none';
});

/* ─── Custom Cursor ─────────────────────────────────────── */
const cursorRing = document.getElementById('cursor');
const cursorDot  = document.getElementById('cursorDot');

if (cursorRing && cursorDot) {
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.left = mx + 'px';
    cursorDot.style.top  = my + 'px';
  });

  (function animateCursor() {
    fx += (mx - fx) * 0.12;
    fy += (my - fy) * 0.12;
    cursorRing.style.left = fx + 'px';
    cursorRing.style.top  = fy + 'px';
    requestAnimationFrame(animateCursor);
  })();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .pc, .cc, .ti, input, textarea, .pbtn');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

/* ─── Navbar: scroll shrink + active section highlight ─── */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nl');

window.addEventListener('scroll', () => {
  // Shrink navbar on scroll
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Highlight active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ─── Mobile hamburger menu ─────────────────────────────── */
const menuBtn  = document.getElementById('menuBtn');
const navMenu  = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  const isOpen = menuBtn.classList.toggle('open');
  navMenu.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
navMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    navMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ─── Theme Toggle ──────────────────────────────────────── */
const themeBtn = document.getElementById('themeBtn');
const themeIco = document.getElementById('themeIco');
let isLight = false;

themeBtn.addEventListener('click', () => {
  isLight = !isLight;
  document.body.classList.toggle('light', isLight);
  themeIco.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Restore saved theme
if (localStorage.getItem('theme') === 'light') {
  isLight = true;
  document.body.classList.add('light');
  if (themeIco) themeIco.className = 'fas fa-moon';
}

/* ─── Typing Animation ──────────────────────────────────── */
const typedEl = document.getElementById('typed');
if (typedEl) {
  const phrases = [
    'AI-powered solutions',
    'deep learning models',
    'computer vision systems',
    'NLP applications',
    'intelligent software'
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function typeLoop() {
    const phrase = phrases[phraseIdx];
    typedEl.textContent = deleting
      ? phrase.slice(0, charIdx--)
      : phrase.slice(0, charIdx++);

    if (!deleting && charIdx > phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    if (deleting && charIdx < 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      charIdx = 0;
    }
    setTimeout(typeLoop, deleting ? 42 : 88);
  }
  typeLoop();
}

/* ─── Particle Canvas ───────────────────────────────────── */
const pCanvas = document.getElementById('particles');
if (pCanvas) {
  const pCtx = pCanvas.getContext('2d');
  let PW, PH;

  function resizeParticles() {
    PW = pCanvas.width  = window.innerWidth;
    PH = pCanvas.height = window.innerHeight;
  }
  resizeParticles();
  window.addEventListener('resize', resizeParticles, { passive: true });

  // Create particles
  const particles = Array.from({ length: 75 }, () => ({
    x:  Math.random() * window.innerWidth,
    y:  Math.random() * window.innerHeight,
    r:  Math.random() * 1.6 + 0.4,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.38,
    a:  Math.random() * 0.4 + 0.1
  }));

  (function drawParticles() {
    pCtx.clearRect(0, 0, PW, PH);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > PW) p.vx *= -1;
      if (p.y < 0 || p.y > PH) p.vy *= -1;

      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(167,139,250,${p.a})`;
      pCtx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 115) {
          pCtx.beginPath();
          pCtx.moveTo(particles[i].x, particles[i].y);
          pCtx.lineTo(particles[j].x, particles[j].y);
          pCtx.strokeStyle = `rgba(124,58,237,${0.13 * (1 - dist / 115)})`;
          pCtx.lineWidth = 0.5;
          pCtx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  })();
}

/* ─── Mouse Tail Particles ──────────────────────────────── */
const tailCanvas = document.getElementById('tail');
if (tailCanvas && window.innerWidth > 768) {
  const tCtx = tailCanvas.getContext('2d');

  function resizeTail() {
    tailCanvas.width  = window.innerWidth;
    tailCanvas.height = window.innerHeight;
  }
  resizeTail();
  window.addEventListener('resize', resizeTail, { passive: true });

  const tails = [];

  window.addEventListener('mousemove', e => {
    for (let i = 0; i < 3; i++) {
      tails.push({
        x:    e.clientX,
        y:    e.clientY,
        vx:   (Math.random() - 0.5) * 1.8,
        vy:   (Math.random() - 0.5) * 1.8 - 0.4,
        life: 1,
        size: Math.random() * 4 + 1,
        c:    Math.random() > 0.5 ? '124,58,237' : '167,139,250'
      });
    }
  }, { passive: true });

  (function animateTail() {
    tCtx.clearRect(0, 0, tailCanvas.width, tailCanvas.height);
    for (let i = tails.length - 1; i >= 0; i--) {
      const t = tails[i];
      t.x    += t.vx;
      t.y    += t.vy;
      t.life -= 0.032;
      t.size *= 0.97;
      if (t.life <= 0) { tails.splice(i, 1); continue; }
      tCtx.beginPath();
      tCtx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
      tCtx.fillStyle    = `rgba(${t.c},${t.life})`;
      tCtx.shadowBlur   = 8;
      tCtx.shadowColor  = `rgba(${t.c},.8)`;
      tCtx.fill();
    }
    requestAnimationFrame(animateTail);
  })();
}

/* ─── Skill Bar Animation on Scroll ────────────────────── */
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.sbf').forEach(bar => {
        const match = bar.style.cssText.match(/--w:\s*([^;]+)/);
        if (match) bar.style.width = match[1].trim();
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.scat').forEach(card => barObserver.observe(card));

/* ─── Counter Animation on Scroll ──────────────────────── */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.an').forEach(el => {
        const target  = parseFloat(el.dataset.t);
        const isFloat = target % 1 !== 0;
        let startTime = null;

        (function step(timestamp) {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / 1600, 1);
          const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const value    = eased * target;
          el.textContent = isFloat ? value.toFixed(1) : Math.floor(value);
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = isFloat ? target.toFixed(1) : target;
          }
        })(performance.now());
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.astats').forEach(el => counterObserver.observe(el));

/* ─── Skill Modal ───────────────────────────────────────── */
const skillModal = document.getElementById('sModal');
const skillCard  = document.getElementById('sCard');
const skillIco   = document.getElementById('sIco');
const skillName  = document.getElementById('sName');
const skillDesc  = document.getElementById('sDesc');
const skillLvl   = document.getElementById('sLvl');

function openSkillModal(el) {
  const styleAttr = el.getAttribute('style') || '';
  const colorMatch = styleAttr.match(/--c:\s*([^;]+)/);
  const color = colorMatch ? colorMatch[1].trim() : '#a78bfa';

  const imgEl = el.querySelector('img');
  const icoEl = el.querySelector('i');

  skillCard.style.borderColor = color;
  skillCard.style.boxShadow   = `0 0 50px ${color}44`;

  if (imgEl) {
    skillIco.innerHTML = `<img src="${imgEl.src}" alt="${el.dataset.n}" style="width:80px;height:80px;object-fit:contain"/>`;
  } else if (icoEl) {
    skillIco.innerHTML = `<i class="${icoEl.className}" style="font-size:5rem;color:${color}"></i>`;
  }

  skillName.textContent = el.dataset.n;
  skillName.style.color = color;
  skillDesc.textContent = el.dataset.d;

  const level = el.dataset.l || '80';
  skillLvl.innerHTML = `
    <div class="lvl-label"><span>Proficiency</span><span>${level}%</span></div>
    <div class="lvl-bg">
      <div id="lvlFill" class="lvl-fill" style="background:${color};box-shadow:0 0 10px ${color};width:0%"></div>
    </div>`;

  skillModal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Animate bar after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const fill = document.getElementById('lvlFill');
      if (fill) fill.style.width = level + '%';
    });
  });
}

function closeSkillModal() {
  skillModal.classList.remove('open');
  document.body.style.overflow = '';
}

// Only attach to items that have data-n (not the duplicate set)
document.querySelectorAll('.ti[data-n]').forEach(el => {
  el.addEventListener('click', () => openSkillModal(el));
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openSkillModal(el); });
  el.setAttribute('tabindex', '0');
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', `View ${el.dataset.n} skill details`);
});

document.getElementById('sClose').addEventListener('click', closeSkillModal);
document.getElementById('sBg').addEventListener('click', closeSkillModal);

/* ─── CV Modal ──────────────────────────────────────────── */
const cvModal = document.getElementById('cvModal');

function openCVModal(e) {
  e.preventDefault();
  cvModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCVModal() {
  cvModal.classList.remove('open');
  document.body.style.overflow = '';
}

const cvBtn  = document.getElementById('cvBtn');
const cvBtn2 = document.getElementById('cvBtn2');
if (cvBtn)  cvBtn.addEventListener('click',  openCVModal);
if (cvBtn2) cvBtn2.addEventListener('click', openCVModal);

document.getElementById('cvClose').addEventListener('click', closeCVModal);
document.getElementById('cvBg').addEventListener('click', closeCVModal);

/* ─── Global Escape key to close modals ─────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeSkillModal();
    closeCVModal();
    closeGoogleModal();
    closeHacktoberModal();
    closeImageFullscreen();
  }
});

/* ─── Google Arcade Modal ───────────────────────────────── */
function openGoogleModal() {
  const googleModal = document.getElementById('googleModal');
  googleModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGoogleModal() {
  const googleModal = document.getElementById('googleModal');
  googleModal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Hacktoberfest Modal ───────────────────────────────── */
function openHacktoberModal() {
  const hacktoberModal = document.getElementById('hacktoberModal');
  hacktoberModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeHacktoberModal() {
  const hacktoberModal = document.getElementById('hacktoberModal');
  hacktoberModal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Image Fullscreen ──────────────────────────────────── */
function openImageFullscreen(src) {
  const fullscreen = document.getElementById('imageFullscreen');
  const img = document.getElementById('fullscreenImg');
  img.src = src;
  fullscreen.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeImageFullscreen() {
  const fullscreen = document.getElementById('imageFullscreen');
  fullscreen.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── Certificate Fullscreen ────────────────────────────── */
function openCertFullscreen(src) {
  openImageFullscreen(src);
}

/* ─── Certificate Flip Cards (Auto-flip on hover) ────────── */
document.addEventListener('DOMContentLoaded', () => {
  const flipContainers = document.querySelectorAll('.cc-flip-container');
  
  flipContainers.forEach(container => {
    // Flip on mouse enter
    container.addEventListener('mouseenter', () => {
      container.classList.add('flipped');
    });
    
    // Flip back on mouse leave
    container.addEventListener('mouseleave', () => {
      container.classList.remove('flipped');
    });
  });
});

/* ─── Contact Form ──────────────────────────────────────── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const original  = submitBtn.innerHTML;

    submitBtn.innerHTML  = '<i class="fas fa-check"></i> Sent!';
    submitBtn.style.background = 'linear-gradient(135deg,#10b981,#34d399)';
    submitBtn.disabled   = true;

    setTimeout(() => {
      submitBtn.innerHTML  = original;
      submitBtn.style.background = '';
      submitBtn.disabled   = false;
      contactForm.reset();
    }, 3000);
  });
}

/* ─── Smooth scroll for anchor links ────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Modern Scroll Animations ──────────────────────────── */
// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector('.hero-content');
  const heroWallpaper = document.querySelector('.hero-wallpaper');
  
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.opacity = 1 - (scrolled / 600);
  }
  
  if (heroWallpaper && scrolled < window.innerHeight) {
    heroWallpaper.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
}, { passive: true });

// Section reveal animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('section-visible');
      
      // Add stagger animation to children
      const children = entry.target.querySelectorAll('.animate-child');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.classList.add('child-visible');
        }, index * 100);
      });
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('.sec').forEach(section => {
  section.classList.add('section-hidden');
  sectionObserver.observe(section);
});

// Add animate-child class to elements that should animate
document.querySelectorAll('.sec .sh, .sec .wrap > *:not(.sh)').forEach(el => {
  if (!el.classList.contains('sh')) {
    el.classList.add('animate-child');
  }
});

// Smooth scroll progress indicator
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.pageYOffset / windowHeight) * 100;
  progressBar.style.width = scrolled + '%';
}, { passive: true });

// Add magnetic effect to buttons
document.querySelectorAll('.btn, .pbtn, .ach-btn').forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

// Floating animation for skill icons
const floatObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'float 3s ease-in-out infinite';
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.ti').forEach((icon, index) => {
  icon.style.animationDelay = `${index * 0.1}s`;
  floatObserver.observe(icon);
});


/* ─── Back to Top Button ────────────────────────────────── */
const backToTopBtn = document.getElementById('backToTop');

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

// Scroll to top when button is clicked
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
