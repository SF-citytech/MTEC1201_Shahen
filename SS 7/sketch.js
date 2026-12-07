// Shahen F The great chase


let ball; 
let ball2;
let ballAmt = 20;
let img; 
let img2;
let img3; 
let ms;
let balls = [];
let state = 1;

function preload(){
  img = loadImage("covid2.png");
  img3 = loadImage("space.png");
  img2 = loadImage("mask.png")
}

function setup() {
  createCanvas(600, 600);

for (let i = 0; i < ballAmt; i++) {
  let x = random(width);
  let y = random(height);
  let size = random(50, 90);
  balls.push(new Ball(size, img));
}
/*
ball = new Ball(100, 200, 50,  "blue");
ball2 = new Ball(300, 300, 20, "red");
*/
print(ball);
  }

function draw() {

if (state === 1){
  runScene1()
}
if (state === 2){
  runScene2()
}

}

class Ball {
constructor(tempSize, tempimg) {
  this.x = 300;
  this.y = 300;
  this.size = tempSize;
  this.img = tempimg;
}
show() {
  image(this.img, this.x, this.y, this.size, this.size);
}

move() {
  this.x += random (-2,3);
  this.y += random(-3, 2);

}

}

function runScene1(){
  background(50, 100, 200);
textSize(23);
fill(37, 10, 66);
  text('QUICK! Click the mask to escape the spread of covid!!!', 10, 200);
fill(235, 197, 7);
  circle(0, 20, 300);

  fill(5, 179, 14);
  rect(0, 500, 600, 400);
 for (let i = 0; i < ballAmt; i++) {
  balls[i].show();
  balls[i].move();

  

  ms = millis();
if (ms/ 1000 > 2){
  image(img2, 475, 10, 100, 100);
}

 }
    /*fill("blue");
  ellipse(ball.x, ball.y, ball.size);
  ball.x += random(-5, 5);*/
}

function mousePressed() {
state = state + 1;
}

function runScene2(){
  background("black");
  image(img3, 150, 150, 300, 300);
  textSize(30);
  fill("white");
  text('You have escaped, but at what cost...', 30, 100);
}