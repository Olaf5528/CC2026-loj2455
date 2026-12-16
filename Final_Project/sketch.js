// HandPose 
let handPose;
let video;
let hands = [];

// Sound variables
let dreamSounds = [];     // Stores all three sounds
let dreamSound = null;    // Currently selected sound

let soundG, soundR, soundB; // Individual sound variables for each color

// Previous collision states
let wasInsideGreen = false;
let wasInsideRed = false;
let wasInsideBlue = false;


let previousX = 300;
let previousY = 300;
let dreamSpeed = 0;
let soundVolume = 0;
let soundStarted = false;

// Projection mapping variables
let pMapper; // Mapper instance
let myGreen;
let myRed;
let myBlue;
let myDream;


// Global variables for position and stardust trail
let dreamX = 300;
let dreamY = 300;
let stardust = [];

// Background 
let mySpace;
let backgroundStars = [];


async function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  
  

  for (let i = 0; i < 300; i++) {
  backgroundStars.push({
    x: random(width),
    y: random(height),
    size: random(0.5, 3),
    speed: random(0.1, 0.5)
  });
 }

  // Create the projection mapper
  pMapper = createProjectionMapper(this);

  // Create independent projection surfaces
  mySpace = pMapper.createQuadMap(windowWidth, windowHeight);
  myGreen = pMapper.createPolyMap(6);
  myRed = pMapper.createPolyMap(6);
  myBlue = pMapper.createPolyMap(6);
  myDream = pMapper.createQuadMap(windowWidth, windowHeight);

  //Webcam 
  video = createCapture(VIDEO, { flipped: true });
  video.size(640, 480);
  video.hide();

  // Load the HandPose model
   handPose = await ml5.handPose();
  console.log("HandPose model loaded!");

  // Load sounds for each galaxy projection
  soundG = await loadSound("Star_Wars.wav");
  soundR = await loadSound("Star_Trek.wav");
  soundB = await loadSound("Dune.wav");

  // Load all three sounds
  dreamSounds = await Promise.all([
    loadSound("Dream.wav"),
    //loadSound("Dream2_3.wav"),
    //loadSound("Dream3.3.wav")
  ]);

  console.log("All Dream sounds loaded!");

    // Start hand detection
  handPose.detectStart(video, gotHands);

  console.log("Green Projection:", myGreen);
}

function draw() {
  background(15, 18, 32);

  
  
 // Dream movement toward the index finger
  if (hands.length > 0) {

    let indexFinger = hands[0].index_finger_tip;

    let targetX = map(indexFinger.x, 0, video.width, width, 0);
    let targetY = map(indexFinger.y, 0, video.height, 0, height);

    dreamX = lerp(dreamX, targetX, 0.07);
    dreamY = lerp(dreamY, targetY, 0.07);
  }
  // Check galaxy collisions
  let isInsideGreen = checkCollision(myGreen);
  let isInsideRed = checkCollision(myRed);
  let isInsideBlue = checkCollision(myBlue);

// Green galaxy sound
if (isInsideGreen && !wasInsideGreen && !soundG.isPlaying()) {
  console.log("Dream entered the Green Galaxy");
  soundG.play();
}
// Stop when Dream leaves
if (!isInsideGreen && wasInsideGreen && soundG.isPlaying()) {
  soundG.stop();
}
// Red galaxy sound
if (isInsideRed && !wasInsideRed && !soundR.isPlaying()) {
  console.log("Dream entered the Red Galaxy");
  soundR.play();
}
if (!isInsideRed && wasInsideRed && soundR.isPlaying()) {
  soundR.stop();
}
// Blue galaxy sound
if (isInsideBlue && !wasInsideBlue && !soundB.isPlaying()) {
  console.log("Dream entered the Blue Galaxy");
  soundB.play();
}
if (!isInsideBlue && wasInsideBlue && soundB.isPlaying()) {
  soundB.stop();
}

  // Update previous collision states
  wasInsideGreen = isInsideGreen;
  wasInsideRed = isInsideRed;
  wasInsideBlue = isInsideBlue;

  // Speed Movement
  dreamSpeed = dist(previousX, previousY, dreamX, dreamY);

  // Detect movement
  let isMoving = dreamSpeed > 0.5;

  //retrigger sound while moving
  if (isMoving) {

    if (dreamSound === null || !dreamSound.isPlaying()) {

      dreamSound = random(dreamSounds);

      
      dreamSound.amp(1);
      dreamSound.play();
    }

  } else {

    // Stop immediately when Dream stops moving
    if (dreamSound !== null) {

      dreamSound.stop();
      dreamSound = null;
    }
  }

  // Generate stardust particles
  if (frameCount % 1 === 0) {
    stardust.push({
      x: dreamX + random(-15, 15),  // Horizontal position
      y: dreamY + random(-15, 15),  // Vertical position
      vx: random(-0.4, 0.4),       // Horizontal movement
      vy: random(0.2, 1.0),        // Gently floats downward
      size: random(2, 6),          // Circle diameter
      alpha: 255,                  // Gradual fading
      twinkleSpeed: random(0.05, 0.2)
    });
  }

  mySpace.displaySketch(drawSpace);
  blendMode(ADD);
  //Display RGB projection surfaces

  myGreen.displaySketch(drawGreen);
  myRed.displaySketch(drawRed);
  myBlue.displaySketch(drawBlue);

  blendMode(BLEND);

  // Adjust the coordinate system for WEBGL
  push();
  translate(-width / 2, -height / 2);

  // Update and display stardust particles
  noStroke();

  // Start at the last element and work backwards
  for (let i = stardust.length - 1; i >= 0; i--) {

    // Temporary variable for the current particle
    let p = stardust[i];

    // Particle movement
    p.x += p.vx;
    p.y += p.vy;

    // Gradually fade out
    p.alpha -= 3.5;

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

  //Display Dream
  drawDream(dreamX, dreamY);

  pop();

  //Save the position for the next frame
  previousX = dreamX;
  previousY = dreamY;
}


// Mapping Controls

function keyPressed() {
  switch (key) {

    case "c":
      pMapper.toggleCalibration();
      break;

    case "f":
      let fs = fullscreen();
      fullscreen(!fs);
      break;

    case "l":
      pMapper.load("maps/map.json");
      break;

    case "s":
      pMapper.save("map.json");
      break;
  }
}


function gotHands(results) {
  hands = results;
  console.log("Hands detected:", hands);
}


