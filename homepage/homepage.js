
let day = new Date().getDay();
let svgElement = document.getElementById('svg-color');
let svgColor;

let headingElement = document.getElementById('main-heading');
let headingColor;
let headingHover;

let paragraphElement = document.getElementById('paragraph');
let paragraphBox = document.getElementById('paragraph-box');
let paragraphColor;
let paragraphHover;

let listElement = document.getElementById('list');
let listBox = document.getElementById('list-box');
let listColor;
let listHover;

console.log("Day: ", day);

if (day  == 2 || day == 4) {
  svgColor = "#0eff00";
}else {
  svgColor = "#ff0000";
}

svgElement.style.fill = svgColor;

if (day == 1) {
  headingColor = "#fffb00"; // yellow and indigo
  headingHover = "#5e00ff";
  
  paragraphColor = "#00ffd4"; // cyan  and black
  paragraphHover = "#000000"

  listColor = "#33ff00"; // lime and blue
  listHover = "#0029ff"; 
} else if (day == 2) {
  headingColor = "#33ff00"; // lime and blue 
  headingHover = "#0029ff";

  paragraphColor = "#e400ff"; // magenta and black
  paragraphHover = "#000000";

  listColor = "#fffb00"; // yellow and indigo
  listHover = "#5e00ff";
} else if (day == 3) {
  headingColor = "#00ffd4"; // cyan and black 
  headingHover = "#000000";

  paragraphColor = "#fffb00"; // yellow and indigo
  paragraphHover = "#5e00ff";

  listColor = "#ff6200"; // orange and blue
  listHover = "#0029ff";
} else if (day == 4) {
  headingColor = "#ffffff"; // white and purple 
  headingHover = "#6a00ff"; 

  paragraphColor = "#33ff00"; // lime and black
  paragraphHover = "#000000";

  listColor = "#00ffd4"; // cyan and indigo
  listHover = "#5e00ff"
} else if (day == 5) {
  headingColor = "#e400ff"; // magenta and black 
  headingHover = "#000000";

  paragraphColor = "#00ffd4"; // cyan and blue
  paragraphHover = "#0029ff";

  listColor = "#fffb00"; // yellow and purple
  listHover = "#6a00ff"; 
} else if (day == 6) {
  headingColor = "#ff6200"; // orange and charcoal 
  headingHover = "#1a1a1a";  

  paragraphColor = "#33ff00"; // lime and indigo
  paragraphHover = "#5e00ff";

  listColor = "#00ffd4"; // cyan and black
  listHover = "#000000";
}else {
  headingColor = "#33ff00"; // lime and blue 
  headingHover = "#0029ff";

  paragraphColor = "#e400ff"; // magenta and cyan
  paragraphHover = "#00ffd4";

  listColor = "#fffb00"; // yellow and orange
  listHover = "#ff6200";
}

headingElement.style.color = headingColor;
headingElement.style.backgroundColor = ""; 

headingElement.addEventListener("mouseover", function() {
  headingElement.style.color = headingHover;
  headingElement.style.backgroundColor = headingColor;
});

headingElement.addEventListener("mouseout", function() {
  headingElement.style.color = headingColor;
  headingElement.style.backgroundColor = "";
});

paragraphElement.style.color = paragraphColor;
paragraphBox.style.backgroundColor = "";

paragraphBox.addEventListener("mouseover", function() {
  paragraphElement.style.color = paragraphHover;
  paragraphBox.style.backgroundColor = paragraphColor;
});

paragraphBox.addEventListener("mouseout", function() {
  paragraphElement.style.color = paragraphColor;
  paragraphBox.style.backgroundColor = "";
});

listElement.style.color = listColor;
listBox.style.backgroundColor = "";

listBox.addEventListener("mouseover", function() {
  listElement.style.color = listHover;
  listBox.style.backgroundColor = listColor;
});

listBox.addEventListener("mouseout", function() {
  listElement.style.color = listColor;
  listBox.style.backgroundColor = "";
});

listElement.style.color = listColor;
listElement.style.setProperty("--list-color", listColor);
listElement.style.setProperty("--list-hover", listHover);
