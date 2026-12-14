let paddle1Y = 200;
let paddle2Y = 200;
let ballX = 200;
let ballY = 200;
let ballVelocityX = 4;
let ballVelocityY = 4;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);

  fill(0, 0, 0);
  line(20, paddle1Y - 50, 20, paddle1Y + 50);
  if (keyIsDown("w")) {
    paddle1Y -= 6;
  }

  if (keyIsDown("s")) {
    paddle1Y += 6;
  }

  line(380, paddle2Y - 50, 380, paddle2Y + 50);
  if (keyIsDown(DOWN_ARROW)) {
    paddle2Y += 6;
  }
  if (keyIsDown(UP_ARROW)) {
    paddle2Y -= 6;
  }

  circle(ballX, ballY, 20);
  ballX += ballVelocityX;
  ballY += ballVelocityY;

  if (ballY < 0 || ballY > height) {
    ballVelocityY *= -1;
  }

  if (ballX < 0 || ballX > width) {
    ballVelocityX *= -1;
  }
  if (
    ballX - 10 < 30 &&
    ballX > 10 &&
    ballY > paddle1Y - 50 &&
    ballY < paddle1Y + 50
  ) {
    ballVelocityX = abs(ballVelocityX);
  }

  if (
    ballX + 10 > 370 &&
    ballX < 390 &&
    ballY > paddle2Y - 50 &&
    ballY < paddle2Y + 50
  ) {
    ballVelocityX = -abs(ballVelocityX);
  }

  if (ballX < 0 || ballX > width) {
    ballX = 200;
    ballY = 200;
    ballVelocityX *= -1;
  }
}
