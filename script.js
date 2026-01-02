const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// ================== CANVAS RESPONSIVE (SOLUCIÓN REAL) ==================
let W, H, dpr;

function resizeCanvas() {
  dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  W = rect.width;
  H = rect.height;

  canvas.width = W * dpr;
  canvas.height = H * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// ================== FRASES ==================
const palabras = [
  "PERDÓN POR HACERTE ENOJAR 🥺",
  "POR HACERTE SENTIR MAL A VECES 🥺",
  "QUIERO QUE SEPAS ALGO 💖",
  "TE AMO CON TODO MI CORAZÓN 💓",
  "ERES MI VIDA 💓",
  "MI LUZ ✨",
  "MI TODO 💕",
  "MI AMOR ❤️"
];

let palabraIndex = 0;
let y = -50;

// ================== TEXTO RESPONSIVE ==================
function getFontSize() {
  return window.innerWidth < 600 ? 22 : 40;
}

// ================== AUDIO ==================
const musica = new Audio("La Gloria Eres Tu.mp3");
musica.loop = true;
musica.volume = 0.5;
let musicaActiva = false;

const clickSound = new Audio("click.mp3");
clickSound.volume = 0.7;

// ================== PARTÍCULAS ==================
let particulas = [];

class Particula {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 6 + 4;
    this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6;
    this.life = 40;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.radius *= 0.95;
    this.life--;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.life / 40;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

// ================== DIBUJO ==================
function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  const fontSize = getFontSize();
  ctx.font = `bold ${fontSize}px Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffb6e6";

  ctx.fillText(
    palabras[palabraIndex],
    W / 2,
    y
  );

  y += 2.5;

  if (y > H + fontSize) {
    palabraIndex = (palabraIndex + 1) % palabras.length;
    y = -fontSize;
  }

  particulas.forEach(p => {
    p.update();
    p.draw();
  });
  particulas = particulas.filter(p => p.life > 0);
}

setInterval(draw, 30);

// ================== BOTÓN SONIDO ==================
const btn = document.createElement("button");
btn.textContent = "🔊";
Object.assign(btn.style, {
  position: "fixed",
  top: "20px",
  right: "20px",
  zIndex: 10,
  fontSize: "2rem",
  background: "#222",
  color: "#ffb6e6",
  border: "none",
  borderRadius: "50%",
  width: "60px",
  height: "60px",
  cursor: "pointer",
  boxShadow: "0 0 15px #ffb6e6"
});
document.body.appendChild(btn);

btn.onclick = () => {
  if (!musicaActiva) {
    musica.play();
    musicaActiva = true;
    btn.textContent = "🔈";
  } else {
    musica.pause();
    musicaActiva = false;
    btn.textContent = "🔊";
  }
};

// ================== CLICK EFECTOS ==================
document.body.addEventListener("click", e => {
  if (!musicaActiva) {
    musica.play();
    musicaActiva = true;
    btn.textContent = "🔈";
  }

  clickSound.currentTime = 0;
  clickSound.play();

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const yClick = e.clientY - rect.top;

  for (let i = 0; i < 25; i++) {
    particulas.push(new Particula(x, yClick));
  }
});
  