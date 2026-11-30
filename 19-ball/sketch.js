//ball oop demo

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dx = random(-5, 5);
    this.dy = random(-5, 5);
    this.radius = random(30, 60);
    this.r = random(100, 150);
    this.g = 0;
    this.b = 255;
  }

  display() {
    noStroke();
    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.radius*2);
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x > width + this.radius) {
      this.x = 0 - this.radius;
    }
    else if (this.x < 0 - this.radius) {
      this.x = width + this.radius;
    }
    else if (this.y > height + this.radius) {
      this.y = 0 - this.radius;
    }
    else if (this.y < 0 - this.radius) {
      this.y = height + this.radius;
    }
  }

  bounceOff(otherBall) {
    let radiiSum = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);
    if (radiiSum >= distanceApart) {
      let tempX = this.dx;
      let tempY = this.dy;
      //collision
      this.dx = otherBall.dx;
      this.dy = otherBall.dy;

      otherBall.dx = tempX;
      otherBall.dy = tempY;

    }
  }
}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  //background(190, 40, 0);
  background(255);

  for (let theBall of ballArray) {
    theBall.move();
    for (let otherBall of ballArray) {
      if (theBall !== otherBall) {
        theBall.bounceOff(otherBall);
      }
    }
    theBall.display();
  }
}

function mousePressed() {
  let someBall = new Ball(mouseX, mouseY);

  ballArray.push(someBall);
}