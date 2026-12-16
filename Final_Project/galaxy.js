// Galaxy Collision Detection
function checkCollision(galaxy) {

  // Convert Dream's coordinates
  let localX = dreamX - width / 2 - galaxy.x;
  let localY = dreamY - height / 2 - galaxy.y;

  // Intersection counter
  let crossings = 0;

  // Loop through all the vertices
  for (let i = 0; i < galaxy.points.length; i++) {

    // Access neighboring vertices
    let pointA = galaxy.points[i];
    let pointB = galaxy.points[(i + 1) % galaxy.points.length];

    // Check vertical alignment
    if (
      (localY >= pointA.y && localY < pointB.y) ||
      (localY < pointA.y && localY >= pointB.y)
    ) {

      // Calculate horizontal intersection
      let intersectionX = map(
        localY,
        pointA.y,
        pointB.y,
        pointA.x,
        pointB.x
      );

      // Count intersections
      if (localX < intersectionX) {
        crossings++;
      }
    }
  }

  // Return true if Dream is inside
  return crossings % 2 === 1;
}