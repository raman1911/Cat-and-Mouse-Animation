var bg;
var cat, mouse;
var catSitting, catWalking, catHappy;
var mouseGift, mouseTease, mouseHappy;
var done = false;

// load all pictures first
function preload() {
  bg = loadImage("images/garden.png");
  catSitting = loadAnimation("images/catSitting.png");
  catWalking = loadAnimation("images/catWalking1.png", "images/catWalking2.png");
  catHappy = loadAnimation("images/catHappy.png");
  mouseGift = loadAnimation("images/mouseGift.png");
  mouseTease = loadAnimation("images/mouseTease1.png", "images/mouseTease2.png");
  mouseHappy = loadAnimation("images/mouseHappy.png");
}

// runs one time
function setup() {
  createCanvas(1000, 800);

  mouse = createSprite(200, 600);
  mouse.addAnimation("standing", mouseGift);
  mouse.addAnimation("teasing", mouseTease);
  mouse.addAnimation("happy", mouseHappy);
  mouse.scale = 0.15;

  cat = createSprite(900, 600);
  cat.addAnimation("sitting", catSitting);
  cat.addAnimation("walking", catWalking);
  cat.addAnimation("happy", catHappy);
  cat.scale = 0.25;

  start();
}

// runs again and again
function draw() {
  background(bg);

  // has the cat reached the mouse?
  if (!done && cat.position.x <= 300) {
    meet();
  }

  drawSprites();

  if (done) {
    textSize(40);
    textAlign(CENTER);
    fill("white");
    stroke("black");
    strokeWeight(5);
    text("Press R to watch again", 500, 100);
  }
}

function start() {
  done = false;
  cat.position.x = 900;
  cat.velocity.x = -5;
  cat.scale = 0.25;
  cat.changeAnimation("walking");

  mouse.changeAnimation("teasing");
  mouse.animation.frameDelay = 25;
}

function meet() {
  done = true;
  cat.velocity.x = 0;
  cat.scale = 0.2;
  cat.changeAnimation("happy");
  mouse.changeAnimation("happy");
}

function keyPressed() {
  if (key === "r" || key === "R") {
    start();
  }
}
