let star = document.querySelector('.star');

let background = document.querySelector('body');

let dark = false; 

function darkMode() {
	background.style.backgroundColor = 'black';
	//update mode variable
	dark = true;
}

// set to light mode
function lightMode() {
	background.style.backgroundColor = 'white';
	dark = false;
}

function modeSwitch() {
	if (dark == false) {
		darkMode();
	} else {
		lightMode();
	}
}

star.addEventListener('pointerdown', modeSwitch);