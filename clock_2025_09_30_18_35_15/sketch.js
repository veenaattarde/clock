function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES); //degrees for easy mapping
}

function draw() {
  background(30);
  translate(width / 2, height / 2); //center
  rotate(-90); //arcs at top

  let now = new Date();
  let h = now.getHours();   // 0–24
  let m = now.getMinutes(); // 0–60
  let s = now.getSeconds(); // 0–60

  //outer ring = hours (24h)
  let hourAngle = map(h, 0, 24, 0, 360);
  stroke(0, 150, 255);   // blue
  strokeWeight(20);
  noFill();
  arc(0, 0, 300, 300, 0, hourAngle);

  //middle ring = minutes (0–60)
  let minuteAngle = map(m, 0, 60, 0, 360);
  stroke(0, 255, 100);   // green
  strokeWeight(20);
  arc(0, 0, 240, 240, 0, minuteAngle);

  //inner ring = seconds (0–60)
  let secondAngle = map(s, 0, 60, 0, 360);
  stroke(255, 80, 80);   // red
  strokeWeight(20);
  arc(0, 0, 180, 180, 0, secondAngle);

  //center circle
  noStroke();
  fill(255);
  ellipse(0, 0, 20, 20);
}