// Dream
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

    if (i % 2 === 0) {
      r = 40;
    } else {
      r = 22;
    }

    // Convert the angle and radius into X and Y coordinates
    // Cosine determines the horizontal position
    // Sine determines the vertical position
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