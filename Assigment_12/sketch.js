//Global variables 
let classifier;
let video;
let label = "Model loading...";
let myFont; 

//Global Sound Variables 
let songs = [];
let currentSong = null;
let isPlayingMusic = false;
let canTrigger = true;

// State variable to manage screens
let gameState = 'WELCOME'; // Starts on "WELCOME", switches to "MAIN"

let modelURL = 'https://teachablemachine.withgoogle.com/models/biylTevo-/'


function gotResult(results) {

  if (!results || results.length === 0) return;
  label = results[0].label;

  let isRecognizedSign = (label.trim() === "Sí");

  console.log("Recognized sign:", isRecognizedSign);

  if (gameState === "MAIN") {
    if (isRecognizedSign && !isPlayingMusic) {

      currentSong = random(songs);
      currentSong.play();

      isPlayingMusic = true;

      console.log("Music started");
    } else if (!isRecognizedSign && isPlayingMusic) {
      currentSong.stop();
      isPlayingMusic = false;
      console.log("Music stopped");
    }
  }
}



async function setup() {
  createCanvas(windowWidth, windowHeight);
  // Load all 3 audio files in parallel before setup finishes
  songs = await Promise.all([
    loadSound('Cielito_Lindo_3.wav'),
    loadSound('La_Cucaracha_2.wav'),
    loadSound('El_mariachi_loco.wav')
  ]);
  console.log("All audio files loaded!");

  // Set up webcam capture
  video = createCapture(VIDEO, {flipped: true});
  video.size(800, 600);
  video.hide();
  imageMode(CENTER);

  // Load custom font asynchronously
  myFont = await loadFont('Mayan.ttf');

  // Load Teachable Machine model
  classifier = await ml5.imageClassifier(modelURL);
  console.log("Model Succesfully Loaded!");

  classifier.classifyStart(video, gotResult);
}


function draw() {
  background(220);
  push();
  rectMode(CORNER)
  let w = width/3;
  noStroke();
  fill(0, 104, 71);
  rect(0,0, w, height); 

  fill(255); 
  rect(w * 1, 0, w * 1, height);

  fill( 206, 17, 38);
  rect(w * 2, 0, w * 1, height);
  pop();

  textFont(myFont);
  
  if (gameState === 'WELCOME'){
   drawWelcomeScreen();
} else if (gameState === 'MAIN'){
  drawMainScreen();
}
}
 

function drawWelcomeScreen(){
  fill(0);
  textFont(myFont);
  textAlign(CENTER, CENTER);
  textSize(90);
  text("MEXICAN IDENTIFIER", width / 2, 150);

  textSize(30);
  text("HOW TO USE:", width / 2, 300);
  textSize(25);
  text("Do the Mexican sign gesture for “Yes” to see if you're a true Mexican!", width/ 2, 340);

  noStroke();
  fill(0,0,0, 40);
  rect(width/2, 340, 780, 30)

  rectMode(CENTER);
  fill(200, 40, 60);
  rect(width/2, height/ 2 +50 , 240, 70, 15);

  fill(255);
  textSize(36);
  text("Press Aqui", width/2, height/2 + 50);
}


function drawMainScreen(){
  // Draw Title Text near the top of the canvas
  fill(0);
  textFont(myFont);
  textAlign(CENTER, CENTER);
  textSize(90);
  text("MEXICAN IDENTIFIER", width / 2, 150);

  let camX = width/2 - 20; 
  let camY = height/2 + 60;
  image(video, camX, camY, 600, 400);

 push();
rectMode(CENTER);
stroke(196, 164, 132);
strokeWeight(25);
noFill();
rect(camX, camY, 620, 420);
pop();

  noStroke();
  fill(0,0,0, 150);
  rect(camX, camY + 160, 300, 60);

  fill(255);
  textSize(32);
  text(label, camX ,camY +160  );
}

async function mousePressed(){
  await userStartAudio();
  if(gameState === "WELCOME"){
      let btnX = width/2;
      let btnY = height/2 + 50;

      if (mouseX > btnX - 120 && mouseX < btnX + 120 && mouseY > btnY - 35 && mouseY < btnY +35 ){
        gameState = 'MAIN';
      }
  } 
}
