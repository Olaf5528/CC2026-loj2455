
// Green Galaxy Circle 
function drawGreen(mySketch) {
  mySketch.clear();
  mySketch.noFill();
  mySketch.stroke(0, 255, 0);

   
  


  mySketch.push();

  // Move the origin to the center
  mySketch.translate(
    mySketch.width / 2,
    mySketch.height / 2
  );
 
  

  let rings = 40;
  let radius = mySketch.width * 0.4;

  for (let i = 0; i < rings; i++) {

    mySketch.push();

    // Gradually decrease the size
    let size = radius * 2 * pow(0.91, i);

    // Rotate each ellipse
    let angle = i * 0.15 + frameCount * 0.02;

    mySketch.rotate(angle);

    // Decrease stroke thickness toward the center
    mySketch.strokeWeight(size * 0.035);

    mySketch.ellipse(0, 0, size, size * 0.65);

    mySketch.pop();

     mySketch.push();
  mySketch.strokeWeight(3);
  mySketch.fill(255);
  mySketch.scale(cos(frameCount * 0.03), 1);
  mySketch.circle(0, 0, 60);
  mySketch.pop();
  }

  mySketch.pop();
}
































// let swirlHistory = [];

// function drawGreen(mySketch) {

//   mySketch.clear();

//   // Store a new curve configuration every frame
//   swirlHistory.push({
//     angle: frameCount * 0.02,
//     green: random(255),
//     controlPoint: 10,
//     outerTip: random(150, 180),
//   });

//   mySketch.push();

//   mySketch.translate(
//     mySketch.width / 2,
//     mySketch.height / 2
//   );

//   mySketch.scale(0.4);
//   mySketch.noFill();
//   mySketch.strokeWeight(4);
//   mySketch.strokeCap(ROUND);

//   const arms = 6;

//   // Redraw all previous curves
//   for (let j = 0; j < swirlHistory.length; j++) {

//     let swirl = swirlHistory[j];

//     mySketch.push();
//     mySketch.rotate(swirl.angle);
//     mySketch.stroke(15, swirl.green, 10);

//     for (let i = 0; i < arms; i++) {

//       mySketch.push();

//       mySketch.rotate((TWO_PI / arms) * i);

//       mySketch.bezier(
//         0, 0,
//         90, -90,
//         180, -55 + swirl.controlPoint,
//         195, 70 + swirl.outerTip
//       );

//       mySketch.pop();
//     }

//     mySketch.pop();
//   }

//   mySketch.pop();

//   // Prevent the array from growing indefinitely
//   if (swirlHistory.length > 120) {
//     swirlHistory.shift();
//   }
// }