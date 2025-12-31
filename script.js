// Muzik
const music = document.getElementById("music");
const playBtn = document.getElementById("playMusic");
if (music && playBtn) {
  playBtn.addEventListener("click", () => {
    if (music.paused) {
      music.play();
      playBtn.textContent = "Jeda Muzik ⏸️";
    } else {
      music.pause();
      playBtn.textContent = "Main Muzik 🎵";
    }
  });
}

// Canvas untuk Bunga Api
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resize();
window.addEventListener('resize', resize);

// Fungsi rawak
function random(min, max){
  return Math.random() * (max - min) + min;
}

// Bunga api class
class Firework {
  constructor() {
    this.x = random(100, window.innerWidth - 100);
    this.y = window.innerHeight;
    this.targetY = random(50, window.innerHeight / 2);
    this.particles = [];
    this.exploded = false;
    this.color = `hsl(${Math.floor(Math.random() * 360)}deg, 100%, 50%)`;
  }

  update() {
    if(!this.exploded){
      this.y -= 5;
      if(this.y <= this.targetY){
        this.explode();
      }
    } else {
      this.particles.forEach(p => p.update());
      this.particles = this.particles.filter(p => p.alpha > 0);
    }
  }

  explode() {
    this.exploded = true;
    for(let i=0; i<50; i++){
      this.particles.push(new Particle(this.x, this.y, this.color));
    }
  }

  draw() {
    if(!this.exploded){
      ctx.fillStyle = this.color;
      ctx.fillRect(this.x, this.y, 4, 10);
    } else {
      this.particles.forEach(p => p.draw());
    }
  }
}

class Particle {
  constructor(x, y, color){
    this.x = x;
    this.y = y;
    this.vx = random(-3,3);
    this.vy = random(-3,3);
    this.alpha = 1;
    this.color = color;
  }

  update(){
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.02;
  }

  draw(){
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, 3, 3);
    ctx.globalAlpha = 1;
  }
}

let fireworks = [];

function animate(){
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0,0,window.innerWidth,window.innerHeight);

  if(Math.random() < 0.03){
    fireworks.push(new Firework());
  }

  fireworks.forEach(fw => {
    fw.update();
    fw.draw();
  });

  fireworks = fireworks.filter(fw => !fw.exploded || fw.particles.length > 0);

  requestAnimationFrame(animate);
}

animate();