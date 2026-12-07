// moving character
let x = 200;
let y = 200;
const speed = 4;
// shooting stars
let xPositions = [100, 200, 300]
let yPositions = [0, 0, 0]
let colors = ["red", "blue", "orange"]

let xPositions1 = [10, 20, 30]
let yPositions1 = [100, 200, 300]
let colors1 = ["green", "blue", "pink"]



function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
// shooting stars
  for (let i = 0; i < xPositions.length; i++) {
    fill(colors[i]);
    circle(xPositions[i], yPositions[i], 50);
    yPositions[i] += 2;


    circle(xPositions1[i], yPositions1[i], 50);
    xPositions1[i] += 2;
  }
// moving character
  if (keyIsDown(LEFT_ARROW)) {
    x -= speed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x += speed;
  }
  if (keyIsDown(UP_ARROW)) {
    y -= speed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    y += speed;
  }

  circle(x, y, 40);
}
