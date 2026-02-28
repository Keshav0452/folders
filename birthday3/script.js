const envelope = document.getElementById("envelope");
const card = document.getElementById("card");
const slideshow = document.getElementById("slideshow");
const bgMusic = document.getElementById("bgMusic");

let envelopeOpened = false;

// Click event for envelope
envelope.addEventListener("click", () => {
  if (!envelopeOpened) {
    envelope.classList.add("open");
    envelopeOpened = true;

    // Show card after flap animation
    setTimeout(() => {
      document.getElementById("envelopeContainer").style.display = "none";
      card.style.display = "block";
      slideshow.style.display = "block";
      launchBalloons();
      launchConfetti();
      playMusic();
      showSlides(slideIndex);
    }, 1200);
  }
});

// Balloons
function launchBalloons() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = Math.random() * 100 + "vw";
      balloon.style.background = randomColor();
      document.body.appendChild(balloon);
      setTimeout(() => balloon.remove(), 6000);
    }, i * 300);
  }
}

// Confetti
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.background = randomColor();
      confetti.style.animationDuration = (2 + Math.random() * 3) + "s";
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }, i * 50);
  }
}

// Music
function playMusic() {
  bgMusic.volume = 0.5;
  bgMusic.play().catch(err => {
    console.log("Autoplay blocked. Click to start music manually.");
  });
}

// Random color helper
function randomColor() {
  const colors = ["#ff6b6b","#feca57","#1dd1a1","#5f27cd","#54a0ff","#ff9ff3","#ffd32a"];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* ---------- Slideshow ---------- */
let slideIndex = 1;

function showSlides(n) {
  let slides = document.getElementsByClassName("slides");
  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex-1].style.display = "block";
}

function changeSlide(n) {
  showSlides(slideIndex += n);
}
