let justin = document.getElementById("justin");
justin.style.position = "fixed";
justin.style.bottom = "0px";

let position = Math.floor(Math.random() * 5);

// image will remain in the bottom
if (position == 0) {
  // Left
  justin.style.left = "20px";
} else if (position == 1) {
  // Between left and the center
  justin.style.left = "25%";
  justin.style.transform = "translateX(-50%)";
} else if (position == 2) {
  // Center
  justin.style.left = "50%";
  justin.style.transform = "translateX(-50%)";
} else if (position == 3) {
  // Between center and right
  justin.style.left = "75%";
  justin.style.transform = "translateX(-50%)";
} else {
  // Right
  justin.style.right = "20px";
}