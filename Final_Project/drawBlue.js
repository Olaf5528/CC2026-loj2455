// Blue Galaxy Square 

function drawBlue(mySketch) {
  mySketch.clear();
  mySketch.noFill();
  mySketch.stroke(0, 0, 255);

  mySketch.push();

  // Move the origin to the center
  mySketch.translate(
    mySketch.width / 2,
    mySketch.height / 2
  );

  mySketch.rectMode(CENTER);

  let squares = 25;
  let initialSize = mySketch.width * 0.55;

  for (let i = 0; i < squares; i++) {
    mySketch.push();

    // Gradually decrease the size
    let size = initialSize * pow(0.84, i);

    // Rotate each square
    let angle = i * 0.15 + frameCount * 0.01;

    mySketch.rotate(angle);

    // Gradually decrease stroke thickness
    mySketch.strokeWeight(size * 0.08);

    // Draw a square with rounded corners
    mySketch.rect(0, 0, size, size, size * 0.05);

    mySketch.push();
    mySketch.strokeWeight(3);
    mySketch.fill(255);
    mySketch.scale(cos(frameCount * 0.03), 1);
    mySketch.square(0, 0, 60);
    mySketch.pop();


    mySketch.pop();

  }

  mySketch.pop();
}

