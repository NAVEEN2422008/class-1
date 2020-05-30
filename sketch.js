// my first p5 program
// drawing shapes and using mouse

function setup() {
  createCanvas(400, 400);
  background(255);
}

function draw() {
  // background drawn only in setup, drawing on top
  stroke(0);
  strokeWeight(2);

  // a big circle in the middle
  fill(230, 120, 80);
  ellipse(200, 200, 150, 150);

  // a rectangle beside it
  fill(90, 160, 220);
  rect(270, 220, 80, 80);

  // some lines
  stroke(150, 60, 60);
  line(20, 20, 380, 380);
  line(380, 20, 20, 380);

  // triangle on top
  fill(240, 220, 90);
  triangle(200, 50, 150, 120, 250, 120);
}
