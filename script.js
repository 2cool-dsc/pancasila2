let index = 0;

function nextSlide() {
  const slides = document.querySelectorAll(".slide");
  const slider = document.querySelector(".slider-container");

  index = (index + 1) % slides.length;

  slider.style.transform = `translateX(-${index * 100}%)`;
}

// Ganti gambar tiap 6 detik (lebih slow dan halus)
setInterval(nextSlide, 6000);

const slides = document.querySelectorAll("section.timeline-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-slide");
      }
    });
  },
  { threshold: 0.2 }
);

slides.forEach((slide) => observer.observe(slide));
