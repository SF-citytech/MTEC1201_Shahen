//  SHAHEN, A HEROS JOURNEY, BEWARE WHEN TO CLICK MOUSE AND CLICK SPACEBAR

// moving character
let x1 = 225;
let y1 = 225;
const speed = 2;

// ship 
let shipX = 0; 
let shipY = 300; 
let speedX = 2; 
let speedY = 3; 

// enemies
let xPositions = [150, 250, 350, 450]
let yPositions = [0, 0, 0, 0]
let colors = ["blue", "orange", "green", "black"]

let xPositions1 = [0, 0, 0, 0]
let yPositions1 = [150, 250, 350, 450]
let colors1 = ["green", "blue", "pink"]

let img; 
let img2; 
let img3;
let img4;
let img5; 
let img6; 
let rex; 
let back;
let fire; 
let alien;
let fireballs = [];
let speedimg = 5; 
let piglinx = 100
let pigliny = 250

let speedimg2 = 5; 
let winx = 100
let winy = 25
// message
let myFont; 
let x;
let y;

let fontX; 
let fontY;
let ms; 
let seconds; 
let iso; 



let font1; 
let font2; 

let state = 1; 


function preload(){
  img = loadImage("Spaceship.png"); 
  iso = loadFont("Isometra-Regular.ttf");
  img2 = loadImage("tree.png");
  img3 = loadImage("piglin.png");
  img4 = loadImage("netherportal.png"); 
  img5 = loadImage("gold.png"); 
  img6 = loadImage("win.png"); 
  rex = loadImage("rex.png");
  back = loadImage("back.png");
  fire = loadImage("fire.png");
  alien = loadImage("alien.png");
}



function setup() {
  createCanvas(500, 500);
  // message
  x = 0;
  y = 0;
  fontX = 25; 
  fontY = 250;
  for(let i = 0; i < 4; i++) {
    fireballs.push(new Fire(50 + i * 100, 100))
  }
  for(let i = 0; i < 4; i++) {
    fireballs.push(new Fire(100, 50 + i * 100))
  }
}

function draw() {
 if (state === 1) {
  runScene1(); 
 }
 if (state === 2){
  runScene2()
 }
 if (state === 3) {
  runScene3()
 }
 if (state === 4) {
  runScene4()
 }
  if (state === 5) {
  runScene5()
  }
}


function move() {
  shipX += speedX; 
  shipY += speedY; 
}

function bounce() {
  if (shipX > width || shipX < 0) {
    speedX = speedX * -1; 
  }
  if (shipY > height || shipY < 0) {
    speedY = speedY * -1; 
  }
}

function display() {
    fill(100, 150, 130);
     // spaceship 
  image(img, shipX, shipY, 75, 75);
}

function runScene1() {
background("black");
textSize(15);
 textFont("Verdana");
 fill("white");
text("You've been searching for this treasure for your entire life." , 10, 50);
text("Like your father before you, and his father before him.", 10, 150);
text("You've narrowed it down to one final location,", 50, 250);
text("but you've heard the tales... tales of the beast.", 50, 350);
text("Well, only one way to find out...", 90, 450);
text("(Press X to enter)", 350, 475);
}

function keyPressed () { 
if (key === 'x')
  state = 2;
if (key === 'r' && state > 3)
  state = 1;
}

function mousePressed(){
  if (state === 2) {
    state = state + 1;
  }
  if (state === 5){
  state = 1;
}
}

function runScene2() {
   // background slide 1
background(24, 13, 59);

 // message
 ms = millis(); // the amount of ms since our sketch has started 
 textSize(20);
 textFont(iso);
 fill(235, 195, 52);

 if (ms/ 1000 > 3) {
  text("Click planet if you dare to enter...", fontX, fontY);
 }

// planet 
fill("maroon");
ellipse(150, 150, 100, 100); 
// planet rings
fill(107, 29, 29);
ellipse(150, 150, 200, 25);

// stars slide 1
fill("white");
ellipse(100, 300, 5, 5);
ellipse(100, 30, 5, 5);
ellipse(400, 200, 5, 5);
ellipse(450, 100, 5, 5);
ellipse(250, 450, 5, 5);
ellipse(50, 100, 5, 5);
ellipse(450, 450, 5, 5);
ellipse(300, 300, 5, 5);
ellipse(250, 225, 5, 5);
ellipse(300, 50, 5, 5);
ellipse(50, 450, 5, 5);

//FUNCTIONS SPACESHIP
move(); 
bounce();
display(); 
}


function runScene3(){
  background(back);

ms = millis(); 
 if (ms/ 1000 > 3) {
  for(let i = 0; i < 4; i++) {
    fireballs[i].show();
    fireballs[i].moveY();
if (abs(fireballs[i].y - y1) < 10 && abs(fireballs[i].x - x1) < 10) {
      lose();
    }

  }
  for(let i = 4; i < 8; i++) {
    fireballs[i].show();
    fireballs[i].moveX();
    if (abs(fireballs[i].y - y1) < 10 && abs(fireballs[i].x - x1) < 10) {
      lose();
    }
  }
  image(img3, piglinx, pigliny, 150, 150)

  // piglin
if (piglinx > 500 || piglinx < 0) {
    speedimg = - 1 * random(1, 5);
    
    if (speedimg > 10 || piglinx < 0) 
      speedimg = 5;
  }

  piglinx = piglinx + speedimg
 }

  if (abs(x1 - 425) < 50 && abs(y1 - 375) < 50) {
    win();
  }
  print(x1);
  print(y1);

  // moving character
  if (keyIsDown(LEFT_ARROW)) {
    x1 -= speed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x1 += speed;
  }
  if (keyIsDown(UP_ARROW)) {
    y1 -= speed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    y1 += speed;
  }

  image(alien, x1, y1, 20, 20);
image(img4, 375, 300, 100, 175)
//image(img2, 25, 100, 200, 400)

  // message
 textSize(28);
 textFont("Verdana");
 fill("white");
text("IMMINENT DEATH", 100, 30);
text("DODGE OBSTACLES", 90, 60);
text("ENTER PORTAL USE ARROW KEYS", 5, 90);


 }

 //HOW CAN I GET IT TO GO TO END SCREEN WHEN SOMETHING HITS ME
 // EVERYTHING IN SCENE TO TO APPEAR 3 SECONDS LATE



function runScene4(){
  background("green");

  fill(0, 239, 255); 
  rect(0, 0, 500, 250);
  fill("yellow"); 
  ellipse(0, 0, 220, 220);

  textSize(25);
  textFont("Times New Roman");
  fill("black");
  text("Press 'r' to complete", 150, 450);

image(img5, 100, 200, 300, 200)
image(img6, winx, winy, 200, 200)

if (winx > 450 || winx < 0) {
    speedimg2 = - 1 * speedimg2;
    
    if (speedimg2 > 10 || winx < 0) 
      speedimg2 = 5;
  }

  winx = winx + speedimg2 

}


function runScene5(){
  background("black");
image(rex, 130, 150, 200, 200);

textSize(50);
 textFont("Verdana");
 fill("white");
text("You Lost", 125, 100);

textSize(40);
 textFont("Verdana");
 fill("white");
text("Click on X to try again", 10, 450);
}


function lose() {
  state = 5; 
}
function win() {
  state = 4;
}


class Fire {
  constructor(tempX, tempY) {
    this.x = tempX 
    this.y = tempY
  }
  show(){
    image(fire, this.x, this.y, 50, 50);
  }
  moveY(){
// fireball
  //  this.x += 1;
   this.y += 1;
  }
  moveX(){
    this.x += 1;
  }
  
  
  
  
  /*
  collide(playerX, playerY) {
    if (abs(this.x - playerX) < 10)  {
        state = 5; 
    }
  }*/
}

// alien being ball
// transitions dont work 
// fix winning slide