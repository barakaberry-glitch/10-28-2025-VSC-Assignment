let cirSize, angle, angleSpeed; 
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  background(11, 60, 94, 255);

  cirSize = 200; 
  angle = 0; 
  angleSpeed = 1;

  let i;

for (i=0; i<270; i++)
{
  
  cirSize = map(sin(angle),-1,1,5,300);
  circle(width*(1/4), height/2, cirSize);
  
  cirSize = map(sin(angle),-1,1,5,300);
  circle(width*(3/4), height/2, cirSize);
  
  angle += angleSpeed; 
  

}
}

function draw() {
cirSize = map(sin(angle),-1,1,5,300);
  fill (random(0,256),random(0,256),random(0,256),10)
  circle(width*(1/2), height/2, cirSize*3);

angle += angleSpeed;
}