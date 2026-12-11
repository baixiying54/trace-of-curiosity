let particles = [];
let backgroundColor1;
let backgroundColor2;
let backgroundPresets = [];
let currentPresetIndex = 0;
let trailLayer;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100);
  randomColors();
  
  trailLayer = createGraphics(width, height);
  trailLayer.clear();

  //document.getElementbyId("saveButton").addEventListener("click", saveArtwork);
}

function draw() {
  for (let x = 0; x < width; x++) {
    let amount = map(x, 0, width, 0, 1);
    let c = lerpColor(
      backgroundColor1,
      backgroundColor2,
      amount
    );

    stroke(c);
    line(x, 0, x, height);
  }

  image(trailLayer, 0, 0);

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    particles.push(new Particle(mouseX, mouseY));
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();

    if (particles[i].isDead()) {
      particles.splice(i, 1);
    }
  }
}

    
function mousePressed(event) {
  if (event.target.tagName !== "CANVAS") {
    return;
  }

  let numExplosionParticles = 50;

  for (let i = 0; i < numExplosionParticles; i++) {
    particles.push(new Particle(mouseX, mouseY, true));
  }

  randomColors();
}

function randomColors() {
  let Hue = random(360);

  backgroundColor1 = color(
    Hue,random(40, 70),random(15, 25)
  );

  backgroundColor2 = color(
    (Hue + random(20, 60)) % 360,random(40, 70),random(30, 45)
  );
 }

class Particle {
  constructor(x, y, explosion = false) {
    this.x = x;
    this.y = y;
    this.size = random(2, 5);
    this.life = 100;

    if (explosion) {
      this.vx = random(-5, 5);
      this.vy = random(-5, 5);
    } else {
      this.vx = random(-1, 1);
      this.vy = random(-1, 1);
    }
  }

  update() {
  let oldX = this.x;
  let oldY = this.y;

  let angle = noise(
    this.x * 0.005,
    this.y * 0.005
  ) * TWO_PI * 2;

  this.vx = cos(angle) * 2;
  this.vy = sin(angle) * 2;

  this.x += this.vx;
  this.y += this.vy;

  trailLayer.stroke(255, 40);
  trailLayer.strokeWeight(1.1);

  trailLayer.line(oldX, oldY, this.x, this.y);

  this.life -= 1;
}

  display() {
    noStroke();
    fill(0, 0, 100);
    circle(this.x, this.y, this.size);
  }

  isDead() {
    return this.life <= 0;
  }
}

function saveArtwork() {
  saveCanvas("Traces of Mouse", "png");
}

function clearArtwork() {
  trailLayer.clear();
  particles = [];
}