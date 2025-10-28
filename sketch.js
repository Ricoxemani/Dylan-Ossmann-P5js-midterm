let noiseLevel = 10;
let noiseScale = 0.06;
let noiseSpeed = 0.01;
let noiseX = 1;
let noiseY = 1;
let cubeSize = 50;
let cubeMargin = 30;
let angle = 0;
function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  angleMode(RADIANS);

}

function draw() {
  //randomly changes z axis aangle
  angle = noise(noiseScale * frameCount/10) * 3.14*2;
  //moves noise based on direction of z angle
  noiseX += noiseSpeed*cos(angle);
  noiseY += noiseSpeed*sin(angle);

  //background
  push();
  resetMatrix(); // clear transforms
  noStroke();
  fill(0, 0, 0, 50); // lower alpha = longer trails
  translate(0, 0, -50);
  scale(2);
  rect(-width/2, -height/2, width, height);
  pop();


  //draw cubes
  for(let i = 0; i < width / (cubeSize+cubeMargin); i++){
    push();
    //x translation
    translate(i*(cubeSize+cubeMargin) - (width/2) + cubeSize/2 + cubeMargin, 0);
    for(let j = 0; j < height / (cubeSize+cubeMargin); j++){
     push();
     //y tanslation
     translate(0, j*(cubeSize+cubeMargin) - (height/2) + cubeSize/2 + cubeMargin);
     
     //stroke color based on noise
     noFill();
     strokeWeight(2);
     stroke(((noise(i * noiseScale + noiseX, j * noiseScale) * 2) - 0.7) * 255, 0, ((noise(i * noiseScale + noiseX, j * noiseScale) * - 2) + 1.5) * 255);

     //rotate based on noise
     rotateZ(angle);
     rotateY(noise(i * noiseScale + noiseX, j * noiseScale + noiseY) * noiseLevel);
     

     
     box(cubeSize);
     pop();

    }
    pop();
   

  }
  
  
}