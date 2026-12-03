//connected nodes oop demo
let nodes = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0);

  for (let node of nodes) {
    node.update();
    node.connectTo(nodes);
    node.adjustSize();
  }

  for (let node of nodes) {
    node.display();
  }
}


class MovingPoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 2;
    this.minRadius = 2;
    this.maxRadius = 10;
    this.xTime = random(1000);
    this.yTime = random(1000);
    this.deltaTime = 0.05;
    this.speed = 5;
    this.reach = 300;
    this.colour = color('red');
  }

  display() {
    noStroke();
    fill(this.colour);
    circle(this.x, this.y, this.radius*2);
  }

  update() {
    this.move();
    this.wrapAroundScreen();
  }

  move() {
    let dx = noise(this.xTime);
    let dy = noise(this.yTime);

    dx = map(dx, 0, 1, -this.speed, this.speed);
    dy = map(dy, 0, 1, -this.speed, this.speed);

    this.x += dx;
    this.y += dy;

    this.xTime += this.deltaTime;
    this.yTime += this.deltaTime;
  }

  wrapAroundScreen() {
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

  adjustSize() {
    let mouseDistance = dist(mouseX, mouseY, this.x, this.y);
    if (mouseDistance < this.reach) {
      let theSize = map(mouseDistance, 0, this.reach, this.maxRadius, this.minRadius);
      this.radius = theSize;
    }
    else {
      this.radius = 2;
    }
  }

  connectTo(nodesArray) {
    for (let otherNode of nodesArray) {
      if (this !== otherNode) {
        let distanceApart = dist(this.x, this.y, otherNode.x, otherNode.y);
        if (distanceApart < this.reach) {
          stroke(3);
          stroke(this.colour);
          line(this.x, this.y, otherNode.x, otherNode.y);
        }
      }
    }
  }
}

function mousePressed() {
  let somePoint = new MovingPoint(mouseX, mouseY);
  nodes.push(somePoint);
}