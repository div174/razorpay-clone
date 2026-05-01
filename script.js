// ============================
// RAZORPAY 2026 - script.js
// ============================

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (window.scrollY > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

// Toggle mobile menu
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hero Carousel
let currentHeroSlide = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const heroIndicators = document.querySelectorAll('.carousel-indicators .indicator');
const totalHeroSlides = heroSlides.length;

function showHeroSlide(index) {
  heroSlides.forEach(slide => slide.classList.remove('active'));
  heroIndicators.forEach(ind => ind.classList.remove('active'));
  
  if (index >= totalHeroSlides) currentHeroSlide = 0;
  if (index < 0) currentHeroSlide = totalHeroSlides - 1;
  
  heroSlides[currentHeroSlide].classList.add('active');
  heroIndicators[currentHeroSlide].classList.add('active');
  
  document.getElementById('currentSlide').textContent = String(currentHeroSlide + 1).padStart(2, '0');
}

function nextHeroSlide() {
  currentHeroSlide++;
  showHeroSlide(currentHeroSlide);
}

function prevHeroSlide() {
  currentHeroSlide--;
  showHeroSlide(currentHeroSlide);
}

function goToHeroSlide(index) {
  currentHeroSlide = index;
  showHeroSlide(currentHeroSlide);
}

// Auto-advance hero carousel every 5 seconds
let heroInterval = setInterval(nextHeroSlide, 5000);

// Reset interval on manual navigation
document.querySelectorAll('.carousel-prev, .carousel-next, .indicator').forEach(btn => {
  btn.addEventListener('click', () => {
    clearInterval(heroInterval);
    heroInterval = setInterval(nextHeroSlide, 5000);
  });
});

// Product Tabs Switching
function switchProductTab(index) {
  const tabs = document.querySelectorAll('.ptab');
  const panels = document.querySelectorAll('.ptab-panel');
  
  tabs.forEach(tab => tab.classList.remove('active'));
  panels.forEach(panel => panel.classList.remove('active'));
  
  tabs[index].classList.add('active');
  panels[index].classList.add('active');
}

// Industry Tabs Switching
function switchIndustry(index) {
  const tabs = document.querySelectorAll('.industry-tab');
  const items = document.querySelectorAll('.industry-content-item');
  
  tabs.forEach(tab => tab.classList.remove('active'));
  items.forEach(item => item.classList.remove('active'));
  
  tabs[index].classList.add('active');
  items[index].classList.add('active');
}

// Innovations Carousel
let currentInnovationSlide = 0;
const innovationSlides = document.querySelectorAll('.innovation-slide');
const innovationDots = document.querySelectorAll('.innovations-section .dot');

function showInnovationSlide(index) {
  innovationSlides.forEach(slide => slide.classList.remove('active'));
  innovationDots.forEach(dot => dot.classList.remove('active'));
  
  if (index >= innovationSlides.length) currentInnovationSlide = 0;
  if (index < 0) currentInnovationSlide = innovationSlides.length - 1;
  
  innovationSlides[currentInnovationSlide].classList.add('active');
  innovationDots[currentInnovationSlide].classList.add('active');
}

function goToInnovationSlide(index) {
  currentInnovationSlide = index;
  showInnovationSlide(currentInnovationSlide);
}

// Auto-advance innovations carousel
setInterval(() => {
  currentInnovationSlide++;
  showInnovationSlide(currentInnovationSlide);
}, 6000);

// No Code Carousel
let currentNoCodeSlide = 0;
const noCodeSlides = document.querySelectorAll('.nocode-slide');
const noCodeDots = document.querySelectorAll('.nocode-section .dot');

function showNoCodeSlide(index) {
  noCodeSlides.forEach(slide => slide.classList.remove('active'));
  noCodeDots.forEach(dot => dot.classList.remove('active'));
  
  if (index >= noCodeSlides.length) currentNoCodeSlide = 0;
  if (index < 0) currentNoCodeSlide = noCodeSlides.length - 1;
  
  noCodeSlides[currentNoCodeSlide].classList.add('active');
  noCodeDots[currentNoCodeSlide].classList.add('active');
}

function goToNoCodeSlide(index) {
  currentNoCodeSlide = index;
  showNoCodeSlide(currentNoCodeSlide);
}

// Auto-advance no-code carousel
setInterval(() => {
  currentNoCodeSlide++;
  showNoCodeSlide(currentNoCodeSlide);
}, 5000);

// FAQ Toggle
function toggleFaq(element) {
  element.classList.toggle('open');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#signup' && href !== '#login' && href !== '#contact') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  showHeroSlide(0);
  showInnovationSlide(0);
  showNoCodeSlide(0);
});