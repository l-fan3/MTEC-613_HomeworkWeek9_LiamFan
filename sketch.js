let angle, aSpeed, r, g, b, d;
let bloorp1, bloorp2;

function setup(){
    createCanvas(windowWidth, windowHeight);
    angleMode(DEGREES);
    angle = 0;
    aSpeed = 5;

    //create objects 
    bloorp1 = new ball();
    bloorp2 = new ball();


}


function draw(){
  background(90, 105, 255, 10);

  //first bloorp!
  d = sinMap(10,50);
  r = sinMap(20,255);
  g = sinMap(100,150);
  b = sinMap(50,50);

  bloorp1.display(r,g,b,d);
  bloorp1.update(4);
  bloorp1.keepInCanvas();

  //second bloorp!
  d = sinMap(10,80);
  r = sinMap(200,255);
  g = sinMap(20,150);
  b = sinMap(100,150);

  bloorp2.display(r,g,b,d);
  bloorp2.update(2);
  bloorp2.keepInCanvas();

  angle += aSpeed;
}


function sinMap(start2,stop2){
  let myMap = map(sin(angle),-1,1,start2,stop2);
  return myMap;

}