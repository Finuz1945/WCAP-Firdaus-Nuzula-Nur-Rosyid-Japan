document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu
  const hamburger = document.getElementById("hamburger");
  const nav = document.querySelector(".nav");
  const overlay = document.querySelector(".nav-overlay");
  const navLinks = document.querySelectorAll(".nav-list a");

  function toggleMenu() {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
    overlay.classList.toggle("active");
    document.body.style.overflow = nav.classList.contains("active") ? "hidden" : "";
  }

  hamburger.addEventListener("click", toggleMenu);
  overlay.addEventListener("click", toggleMenu);

  // Close menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("active")) {
        toggleMenu();
      }
    });
  });

  // Counter Animation
  const counterItems = document.querySelectorAll(".counter-item h2");

  function animateCounter(element, target) {
    let current = 0;
    const duration = 3000;
    const step = target / (duration / 16);

    function updateCounter() {
      current += step;
      if (current >= target) {
        element.textContent = Math.round(target).toLocaleString();
        return;
      }
      element.textContent = Math.round(current).toLocaleString();
      requestAnimationFrame(updateCounter);
    }

    updateCounter();
  }

  // Intersection Observer for counter animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.textContent.replace(/,/g, ""));
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  // Observe all counter items
  counterItems.forEach((item) => observer.observe(item));

  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle");
  const themeToggleDesktop = document.getElementById("theme-toggle-desktop");

  // Function to toggle theme
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  }

  // Check for saved theme preference, otherwise use system preference
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
  }

  // Add click event listeners to both theme toggle buttons
  themeToggle.addEventListener("click", toggleTheme);
  themeToggleDesktop.addEventListener("click", toggleTheme);

  // Changing Text Animation
  const textSlides = document.querySelectorAll(".text-slide");
  let currentSlide = 0;

  function showNextSlide() {
    // Hide current slide
    textSlides[currentSlide].classList.remove("active");

    // Move to next slide
    currentSlide = (currentSlide + 1) % textSlides.length;

    // Show new slide
    textSlides[currentSlide].classList.add("active");
  }

  // Initial state
  textSlides[0].classList.add("active");

  // Change text every 4 seconds
  setInterval(showNextSlide, 4000);
});
// Carousel functionality
document.addEventListener("DOMContentLoaded", () => {
  let currentSlide = 0;
  const carousel = document.getElementById("newsCarousel");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  function updateCarousel() {
    if (!carousel) return;

    const items = carousel.children;
    if (items.length === 0) return;

    const itemWidth = items[0].offsetWidth;
    const gap = 20; // Gap between items
    const containerWidth = carousel.parentElement.offsetWidth;
    const itemsPerView = Math.floor(containerWidth / (itemWidth + gap));
    const maxSlides = Math.max(0, items.length - itemsPerView);

    const translateX = -currentSlide * (itemWidth + gap);
    carousel.style.transform = `translateX(${translateX}px)`;

    // Update button states
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide >= maxSlides;
  }

  // Initialize carousel
  updateCarousel();

  // Update on window resize
  window.addEventListener("resize", () => {
    updateCarousel();
  });

  // Button click handlers
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentSlide > 0) {
        currentSlide--;
        updateCarousel();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const items = carousel.children;
      const itemWidth = items[0].offsetWidth;
      const gap = 20;
      const containerWidth = carousel.parentElement.offsetWidth;
      const itemsPerView = Math.floor(containerWidth / (itemWidth + gap));
      const maxSlides = Math.max(0, items.length - itemsPerView);

      if (currentSlide < maxSlides) {
        currentSlide++;
        updateCarousel();
      }
    });
  }

  // Add smooth transition
  if (carousel) {
    carousel.style.transition = "transform 0.3s ease-in-out";
  }
});
// Loading screen
window.addEventListener("load", function () {
  const loadingScreen = document.querySelector(".loading-screen");
  loadingScreen.classList.add("fade-out");
  setTimeout(() => {
    loadingScreen.style.display = "none";
  }, 500);
});

// Scroll to top functionality
const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = "flex";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
