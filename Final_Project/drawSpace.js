function drawSpace(mySketch) {

  mySketch.background(11, 24, 34);
  mySketch.noStroke();

  // Space Nebula
  let layers = 6;

  for (let i = 0; i < layers; i++) {

    // Alternate between two shades of blue
    if (i % 2 === 0) {
      mySketch.fill(22, 41, 67);
    } else {
      mySketch.fill(17, 35, 55);
    }

    let positionY = mySketch.height / layers * i;

    mySketch.beginShape();

    // Upper edge of the nebula
    for (let x = 0; x <= mySketch.width; x += 5) {

      let y = positionY + map(
        noise(x * 0.005, i * 10, frameCount * 0.002),
        0, 1,
        -100, 100
      );

      mySketch.vertex(x, y);
    }

    // Lower edge of the nebula
    for (let x = mySketch.width; x >= 0; x -= 5) {

      let y = positionY + map(
        noise(x * 0.005, i * 10, frameCount * 0.002),
        0, 1,
        -100, 100
      );

      mySketch.vertex(x, y + 80);
    }

    mySketch.endShape(CLOSE);
  }

  // MOVING STARS
  mySketch.fill(255);

  for (let i = 0; i < backgroundStars.length; i++) {

    let star = backgroundStars[i];

    // Move the stars
    star.x += star.speed;

    // Reset their position
    if (star.x > mySketch.width) {
      star.x = 0;
    }

    // Display the stars
    mySketch.circle(star.x, star.y, star.size);
  }
}