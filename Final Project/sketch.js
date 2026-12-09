


//Sound 
let dreamSound; // Stores the audio file
let previousX = 300;
let previousY = 300;
let dreamSpeed = 0;
let soundVolume = 0;
let soundStarted = false;

// Global variables for position and stardust trail
let dreamX = 300;
let dreamY = 300;
let stardust = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);

  dreamSound = await loadSound("Dream.wav");
  dreamSound.setVolume(0);
  dreamSound.loop();
  console.log("Dream sound loaded");
}

function draw() {
  background(15, 18, 32);
  

  // 1. Smooth movement toward the mouse
  dreamX = lerp(dreamX, mouseX, 0.07);
  dreamY = lerp(dreamY, mouseY, 0.07);


  dreamSpeed = dist(previousX, previousY, dreamX, dreamY);

  let dreamVolume = map(dreamSpeed, 0, 50, 0, 1);

  // 2. Generate stardust particles
  if (frameCount % 1 === 0) { //create a particle every frame
    stardust.push({
      x: dreamX + random(-15, 15),  //Horizontal position
      y: dreamY + random(-15, 15), 	//Vertical position
      vx: random(-0.4, 0.4),        //Updating horizontal position
      vy: random(0.2, 1.0),         // Gently floats downward
      size: random(2, 6),           //Circle diameter
      alpha: 255,                    // Gradual fading
      twinkleSpeed: random(0.05, 0.2)// Calculating currentAlpha
    });
  }

  // 3. Additive RGB light mixing
  push();

  rectMode(CENTER);
  blendMode(ADD);
  noStroke();

  // Green light
  fill(0, 255, 0);
  rect(width / 2 - 60, height / 2 + 40, 200, 200);

  // Red light
  fill(255, 0, 0);
  rect(width / 2 + 60, height / 2 + 40, 200, 200);

  // Blue light
  fill(0, 0, 255);
  rect(width / 2, height / 2 - 50, 200, 200);

  pop();

  // 4. Update and display stardust particles
  noStroke();

  for (let i = stardust.length - 1; i >= 0; i--) { // Start at the last element of the array, and work backwards
    let p = stardust[i]; //temporary variable  refers to the current particle object.
    
    // Particle movement
    p.x += p.vx;  // Change horizontal position
    p.y += p.vy; // Change vertical position


    // Gradually fade out
    p.alpha -= 3.5; // Change opacity

    // Create a twinkling effect
    let currentAlpha =
      p.alpha * (0.6 + 0.4 * sin(frameCount * p.twinkleSpeed));

    fill(255, 245, 180, currentAlpha);
    circle(p.x, p.y, p.size);

    // Remove invisible particles
    if (p.alpha <= 0) {
      stardust.splice(i, 1);
    }
  }

  // 5. Display the star character
  drawDream(dreamX, dreamY);

  previousX = dreamX;
  previousY = dreamY;
  dreamSound.setVolume(dreamVolume);

}


// Custom function: Draw the star character
function drawDream(x, y) {
  push();
  translate(x, y);

  // Glowing aura
  noStroke();

  fill(255, 235, 170, 30);
  circle(0, 0, 110);

  fill(255, 240, 190, 60);
  circle(0, 0, 85);

  // Star body
  fill(255, 248, 220);
  stroke(255, 235, 180);
  strokeWeight(2);

  beginShape();

  let points = 5;
  // Loop through the 10 vertices (5 outer and 5 inner)
  for (let i = 0; i < points * 2; i++) {

   // Divide the circle into 10 equal angles (36 degrees each)
   // Multiply by i to move around the circle
   // Subtract HALF_PI to make the star point upward
    let angle = (TWO_PI / (points * 2)) * i - HALF_PI;


    // Alternating between these radii creates the star shape
    let r;
    if (i % 2 === 0 ) {
      r = 40;
    } else {
      r = 22;
    }
    // Convert the angle and radius into X and Y coordinates
    // Cosine determines the horizontal position
    vertex(cos(angle) * r, sin(angle) * r);
  }
  // CLOSE connects the last vertex to the first vertex
  endShape(CLOSE);

  // Eyes
  noStroke();
  fill(40, 35, 60);

  ellipse(-11, -2, 9, 13);
  ellipse(11, -2, 9, 13);

  // Eye highlights
  fill(255);

  ellipse(-13, -5, 3, 4);
  ellipse(9, -5, 3, 4);

  pop();
}











































/*
// Global variables
let pMapper; // Mapper instance

let myGreen; // One face
let myRed;
let myBlue;
let myDream;

// Global variables for position and stardust trail
let dreamX = 300;
let dreamY = 300;
let stardust = []; // The array starts empty because no particles have been generated yet

// Sound 
let dreamSound; // Stores the audio file
let previousX = 300;
let previousY = 300;
let dreamSpeed = 0;
let soundVolume = 0;
let soundStarted = false;

function setup() {
  // p5.mapper needs WEBGL in createCanvas
  createCanvas(windowWidth, windowHeight, WEBGL);

  // Create the mapper
  pMapper = createProjectionMapper(this);

  // Create individual quad surfaces
  myGreen = pMapper.createQuadMap(200, 200);
  myRed = pMapper.createQuadMap(200, 200);
  myBlue = pMapper.createQuadMap(200, 200);
  myDream = pMapper.createQuadMap(width, height);

  dreamSound = new Audio("Dream.wav");
  dreamSound.loop = true;
  dreamSound.volume = 0;
  dreamSound.preservesPitch = false;
}

function draw() {
  background(0);

  // Pass the name of a drawing function into displaySketch()
  myGreen.displaySketch(drawGreen);
  myRed.displaySketch(drawRed);
  myBlue.displaySketch(drawBlue);

  // Display the star character on top of everything
  myDream.displaySketch(drawDream);
}


// p5.mapper passes an offscreen canvas (mySketch)
// into each drawing function

function drawGreen(mySketch) {
  mySketch.clear();
  mySketch.noStroke();

  // Green light
  mySketch.fill(0, 255, 0);
  mySketch.rect(0, 0, myGreen.width, myGreen.height);
}


function drawRed(mySketch) {
  mySketch.clear();
  mySketch.noStroke();

  // Red light
  mySketch.fill(255, 0, 0);
  mySketch.rect(0, 0, myRed.width, myRed.height);
}


function drawBlue(mySketch) {
  mySketch.clear();
  mySketch.noStroke();

  // Blue light
  mySketch.fill(0, 0, 255);
  mySketch.rect(0, 0, myBlue.width, myBlue.height);
}


// Custom function: Draw the star character
function drawDream(mySketch) {
  mySketch.clear();

  // 1. Smooth movement toward the mouse
  dreamX = lerp(dreamX, mouseX, 0.07);
  dreamY = lerp(dreamY, mouseY, 0.07);

  // 2. Generate stardust particles
  if (frameCount % 2 === 0) {
    stardust.push({
      x: dreamX + random(-15, 15),
      y: dreamY + random(-15, 15),
      vx: random(-0.4, 0.4),
      vy: random(0.2, 1.0), // Gently floats downward
      size: random(2, 6),
      alpha: 255,
      twinkleSpeed: random(0.05, 0.2)
    });
  }

  // 3. Update and display stardust particles
  mySketch.noStroke();

  for (let i = stardust.length - 1; i >= 0; i--) {
    let p = stardust[i];

    // Particle movement
    p.x += p.vx;
    p.y += p.vy;

    // Gradually fade out
    p.alpha -= 3.5;

    // Create a twinkling effect
    let currentAlpha =
      p.alpha * (0.6 + 0.4 * sin(frameCount * p.twinkleSpeed));

    mySketch.fill(255, 245, 180, currentAlpha);
    mySketch.circle(p.x, p.y, p.size);

    // Remove invisible particles
    if (p.alpha <= 0) {
      stardust.splice(i, 1);
    }
  }

  // 4. Draw Dream, the puffy star spirit
  mySketch.push();
  mySketch.translate(dreamX, dreamY);

  // Soft luminous aura
  mySketch.noStroke();

  mySketch.fill(255, 235, 170, 30);
  mySketch.circle(0, 0, 110);

  mySketch.fill(255, 240, 190, 60);
  mySketch.circle(0, 0, 85);

  // Puffy rounded star body (using bezierVertex)
  mySketch.fill(255, 248, 220);
  mySketch.stroke(255, 235, 180);
  mySketch.strokeWeight(2);

  mySketch.beginShape();

  // Starting anchor point
  mySketch.vertex(0, -38);

  // Control points and ending anchor points
  // Upper right side
  mySketch.bezierVertex(8, -38);
  mySketch.bezierVertex(10, -20);
  mySketch.bezierVertex(14, -18);

  mySketch.bezierVertex(20, -14);
  mySketch.bezierVertex(36, -20);
  mySketch.bezierVertex(38, -10);

  // Right side
  mySketch.bezierVertex(40, 0);
  mySketch.bezierVertex(22, 6);
  mySketch.bezierVertex(22, 10);

  mySketch.bezierVertex(20, 16);
  mySketch.bezierVertex(32, 30);
  mySketch.bezierVertex(24, 34);

  // Bottom
  mySketch.bezierVertex(16, 40);
  mySketch.bezierVertex(5, 25);
  mySketch.bezierVertex(0, 25);

  mySketch.bezierVertex(-5, 25);
  mySketch.bezierVertex(-16, 40);
  mySketch.bezierVertex(-24, 34);

  // Left side
  mySketch.bezierVertex(-32, 30);
  mySketch.bezierVertex(-20, 16);
  mySketch.bezierVertex(-22, 10);

  mySketch.bezierVertex(-22, 6);
  mySketch.bezierVertex(-40, 0);
  mySketch.bezierVertex(-38, -10);

  // Upper left side
  mySketch.bezierVertex(-36, -20);
  mySketch.bezierVertex(-20, -14);
  mySketch.bezierVertex(-14, -18);

  mySketch.bezierVertex(-10, -20);
  mySketch.bezierVertex(-8, -38);
  mySketch.bezierVertex(0, -38);

  // Close the star shape
  mySketch.endShape(CLOSE);

  // Innocent dreamy eyes
  mySketch.noStroke();
  mySketch.fill(40, 35, 60);

  mySketch.ellipse(-11, -2, 9, 13);
  mySketch.ellipse(11, -2, 9, 13);

  // Eye highlights
  mySketch.fill(255);

  mySketch.ellipse(-13, -5, 3, 4);
  mySketch.ellipse(9, -5, 3, 4);

  mySketch.pop();
}


// Keyboard controls for calibration mode
function keyPressed() {
  switch (key) {

    // Toggle calibration mode
    case "c":
      pMapper.toggleCalibration();
      break;

    // Toggle fullscreen mode
    case "f":
      let fs = fullscreen();
      fullscreen(!fs);
      break;

    // Load calibration JSON file
    case "l":
      pMapper.load("maps/map.json");
      break;

    // Save calibration JSON file
    case "s":
      pMapper.save("map.json");
      break;
  }
}
*/