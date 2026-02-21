const envelope = document.getElementById("envelope");

// Open envelope on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    envelope.classList.add("open");
  }
});

// Open envelope on click
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// Slideshow
const images = [
  "images/photo1.jpeg",
  "images/photo2.jpg",
  "images/photo3.jpg"
];

let index = 0;
const slide = document.getElementById("slide");

setInterval(() => {
  index = (index + 1) % images.length;
  slide.src = images[index];
}, 3000);

// Countdown
const eventDate = new Date("June 27, 2026 00:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) {
    document.querySelector(".timer").innerHTML = "🎉 It's the big day! 🎉";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Music toggle
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "⏸ Pause Music";
  } else {
    music.pause();
    musicBtn.textContent = "🎵 Play Music";
  }
});

// Floating hearts & bows
const decorations = document.querySelector(".decorations");
const icons = ["images/heart.png", "images/bow.webp"];

function createDecoration() {
  const span = document.createElement("span");
  const img = document.createElement("img");

  img.src = icons[Math.floor(Math.random() * icons.length)];
  span.appendChild(img);

  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = (5 + Math.random() * 5) + "s";

  decorations.appendChild(span);

  setTimeout(() => span.remove(), 10000);
}

setInterval(createDecoration, 500);