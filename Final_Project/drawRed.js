
//Red Galaxy Triangle
function drawRed(mySketch) {
  mySketch.clear();
  mySketch.noStroke();
  mySketch.fill(255, 0, 0);

  mySketch.push();

  mySketch.translate(
    mySketch.width / 2,
    mySketch.height / 2
  );

  let arms = 18;
  let angle = TWO_PI / arms;
  let radius = mySketch.width * 0.4;

  mySketch.rotate(frameCount * 0.01);

  for (let i = 0; i < arms; i++) {
    mySketch.push();
    mySketch.rotate(angle * i);

    mySketch.beginShape();
    mySketch.bezierOrder(3);

    // Starting point
    mySketch.vertex(0, 0);

    // Outer curve
    mySketch.bezierVertex(radius * 0.15, -radius * 0.85);
    mySketch.bezierVertex(radius * 0.75, -radius * 0.65);
    mySketch.bezierVertex(radius, 0);

    // Inner curve
    mySketch.bezierVertex(radius * 0.65, -radius * 0.45);
    mySketch.bezierVertex(radius * 0.20, -radius * 0.65);
    mySketch.bezierVertex(0, 0);

    mySketch.endShape(CLOSE);


   

    mySketch.pop();
  }
    
    mySketch.push();
    mySketch.strokeWeight(3);
    mySketch.fill(255);
    mySketch.scale(cos(frameCount * 0.03), 1);
    mySketch.triangle(0, -30, -30, 20, 30, 20, 25);
    mySketch.pop();

  mySketch.pop();
}





























// // Red World Triangle
// function drawRed(mySketch) {
//   mySketch.clear();
//   mySketch.noStroke();

//   mySketch.push();

//   // Move origin to the center
//   mySketch.translate(
//     mySketch.width / 2,
//     mySketch.height / 2
//   );

//   for (let i = 0; i < 150; i++) {

//     let angle = i * 0.2 + frameCount * 0.02;
//     let radius = i * 0.6;

//     // Calculate triangle position
//     let x = cos(angle) * radius;
//     let y = sin(angle) * radius;

//     mySketch.fill(255, 0, 0);

//     mySketch.triangle(
//       x, y - 6,      // Top point
//       x - 5, y + 4,  // Bottom-left point
//       x + 5, y + 4   // Bottom-right point
//     );
//   }

//   mySketch.pop();
// }