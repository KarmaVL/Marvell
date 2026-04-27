const music = document.getElementById("bg-music");
const photo = document.getElementById("photo");
const bg = document.getElementById("bg");
const text = document.getElementById("text");

const images = ["img1.png", "img2.png", "img3.png", "img4.png", "img5.png"];

const texts = [
  "Living our life the fullest",
  "About you",
  "I hope you are a part of my never ending story.",
  "Everything has its own timing... So dont miss it",
  "Sometimes you will never know the value of a moment until it becomes a memory."
];

let index = 0;

// AUTOPLAY FIX
["click", "touchstart", "keydown"].forEach(e => {
  window.addEventListener(e, () => {
    music.play().then(fadeInAudio);
  }, { once: true });
});

// AUDIO FADE IN
function fadeInAudio() {
  let vol = 0;
  music.volume = 0;

  const interval = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      music.volume = vol;
    } else {
      clearInterval(interval);
    }
  }, 200);
}

// SLIDESHOW + TEXT
setInterval(() => {
  // fade out
  photo.style.opacity = 0;
  text.style.opacity = 0;

  setTimeout(() => {
    index = (index + 1) % images.length;

    photo.src = images[index];
    bg.src = images[index];

    text.innerText = texts[index % texts.length];

    photo.style.opacity = 1;
    text.style.opacity = 1;

  }, 800);

}, 3500);