/*
Gamelet: First game code in my JS learning process
Author: Chris Minnick 
Modified By: David Alatishe
Version: 1.0

Instructions:
Include gamelet.js in an HTML document (gamelet.html) containing
an element with an id of 'ball'.
The script will detect when the left, right, up, or down arrow
key is pressed and will move the ball element accordingly.
*/
const ball = document.getElementById("ball");
document.addEventListener("keydown", handleKeyPress);
let positionx = 0; //Starting Position of X-Axis
let positiony = 0; //Starting Position of Y-Axis

function handleKeyPress(e) {
  if (e.code === "ArrowLeft") {
    positionx = positionx - 10; //Effect of pressing left arrow
  }
  if (e.code === "ArrowRight") {
    positionx = positionx + 20; //Effect of pressing right arrow
  }
  if (e.code === "ArrowUp") {
    positiony = positiony - 10; //Effect of pressing up arrow
  }
  if (e.code === "ArrowDown") {
    positiony = positiony + 20; //Effect of pressing down arrow
  }
  if (positionx < 0) {
    positionx = 0; //Ensures there is no negative position of X
  }
  if (positiony < 0) {
    positiony = 0; //Ensures there is no negative position of Y
  }
  refresh(); //returns the ball to starting position
}
function refresh() {
  ball.style.left = positionx + "px";
  ball.style.top = positiony + "px";
}
