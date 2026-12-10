

let clone;
let cloneimg;

async function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL); 
  clone = await loadModel('clone.obj', true);
}

function draw() {
  background(220); 
  orbitControl();

  rotateX(frameCount * 0.01); 
  rotateY(frameCount * 0.01); 

  normalMaterial(); 
  model(clone);
}
