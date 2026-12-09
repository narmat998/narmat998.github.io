




function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL); 
}

function draw() {
  background(220); 
  orbitControl();

  rotateX(frameCount * 0.01); 
  rotateY(frameCount * 0.01); 

  normalMaterial(); 
  box(200); 
}
