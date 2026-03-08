// Smooth entrance overlay
window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 700);
  }
});

// Sticky header style on scroll
const header = document.querySelector(".site-header");
const heroSection = document.getElementById("home");

const onScroll = () => {
  if (!header || !heroSection) return;
  const heroBottom = heroSection.getBoundingClientRect().bottom;
  if (heroBottom <= 80) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
};
document.addEventListener("scroll", onScroll);
onScroll();

// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      navToggle.classList.remove("open");
      navLinks.classList.remove("open");
    }
  });
}

// Scroll reveal with IntersectionObserver
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback
  revealElements.forEach((el) => el.classList.add("visible"));
}

// Testimonial carousel
const track = document.querySelector(".testimonial-track");
const testimonials = document.querySelectorAll(".testimonial-card");
const prevBtn = document.querySelector(".carousel-arrow.prev");
const nextBtn = document.querySelector(".carousel-arrow.next");
const dotsContainer = document.querySelector(".carousel-dots");

let currentIndex = 0;
let autoSlideTimer = null;

if (track && testimonials.length > 0 && dotsContainer) {
  const total = testimonials.length;

  // Clone first/last for seamless looping
  const firstClone = testimonials[0].cloneNode(true);
  const lastClone = testimonials[total - 1].cloneNode(true);
  firstClone.setAttribute("data-clone", "true");
  lastClone.setAttribute("data-clone", "true");
  track.insertBefore(lastClone, testimonials[0]);
  track.appendChild(firstClone);

  const slides = track.querySelectorAll(".testimonial-card");
  let slideWidth = slides[0].offsetWidth + 24; // 24px approx gap

  const createDots = () => {
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      if (i === 0) dot.classList.add("active");
      dot.setAttribute("aria-label", `Show review ${i + 1}`);
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  };

  const updateDots = () => {
    const dots = dotsContainer.querySelectorAll("button");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  };

  const setTrackPosition = () => {
    track.style.transform = `translateX(-${(currentIndex + 1) * slideWidth}px)`;
  };

  const goToSlide = (index) => {
    currentIndex = index;
    setTrackPosition();
    updateDots();
    restartAutoSlide();
  };

  const nextSlide = () => {
    if (currentIndex >= total - 1) {
      // jump instantly to real first, then animate to second
      track.style.transition = "none";
      currentIndex = -1;
      setTrackPosition();
      void track.offsetWidth; // reflow
      track.style.transition = "transform 500ms ease";
    }
    currentIndex++;
    setTrackPosition();
    updateDots();
  };

  const prevSlide = () => {
    if (currentIndex <= 0) {
      track.style.transition = "none";
      currentIndex = total;
      setTrackPosition();
      void track.offsetWidth;
      track.style.transition = "transform 500ms ease";
    }
    currentIndex--;
    setTrackPosition();
    updateDots();
  };

  const startAutoSlide = () => {
    autoSlideTimer = setInterval(nextSlide, 6000);
  };

  const restartAutoSlide = () => {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
    startAutoSlide();
  };

  // Resize observer to keep slideWidth accurate
  window.addEventListener("resize", () => {
    slideWidth = slides[0].offsetWidth + 24;
    setTrackPosition();
  });

  // Init
  createDots();
  track.style.transition = "transform 500ms ease";
  setTrackPosition();
  startAutoSlide();

  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);

  // Pause on hover
  track.addEventListener("mouseenter", () => {
    if (autoSlideTimer) clearInterval(autoSlideTimer);
  });
  track.addEventListener("mouseleave", restartAutoSlide);
}

// Basic front-end handling of contact form submit
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name");

    // Simple UX feedback – integrate with backend / email API as needed.
    alert(
      `Thank you${name ? `, ${name}` : ""}! Your enquiry has been recorded. We will get back to you shortly.`
    );
    contactForm.reset();
  });
}

