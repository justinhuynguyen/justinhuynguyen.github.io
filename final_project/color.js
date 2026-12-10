let horse1 = document.querySelector('#horse1');
let horse2 = document.querySelector('#horse2');
let horse3 = document.querySelector('#horse3');
let rat1 = document.querySelector('#rat1');
let rat2 = document.querySelector('#rat2');
let rat3 = document.querySelector('#rat3');
let rat4 = document.querySelector('#rat4');
let rat5 = document.querySelector('#rat5');
let gif1 = document.querySelector('.gif-1');
let gif2 = document.querySelector('.gif-2');
let gif3 = document.querySelector('.gif-3');
let gif4 = document.querySelector('.gif-4');
let gif5 = document.querySelector('.gif-5');
let gif6 = document.querySelector('.gif-6');
let monkey1 = document.querySelector('#monkey1');
let monkey2 = document.querySelector('#monkey2');
let monkey3 = document.querySelector('#monkey3');
let monkey4 = document.querySelector('#monkey4');
let monkey5 = document.querySelector('#monkey5');
let body = document.body;
let heading = document.querySelector('h1');
let paragraph = document.querySelector('p');
let bgLayer = null;

function invertHorseColors() {
	body.style.backgroundColor = '#ffffff';
	heading.style.color = '#3fd7e2';
	paragraph.style.color = '#3fd7e2';
}

function resetHorseColors() {
	body.style.removeProperty('background-color');
	heading.style.removeProperty('color');
	paragraph.style.removeProperty('color');
}

function invertRatColors() {
	body.style.backgroundColor = '#000000';
	heading.style.color = '#2cc04e';
	paragraph.style.color = '#2cc04e';
	if (rat2) {
		rat2.style.filter = 'invert(62%) sepia(67%) saturate(584%) hue-rotate(84deg) brightness(96%) contrast(89%)';
	}
	if (rat4) {
		rat4.style.filter = 'invert(62%) sepia(67%) saturate(584%) hue-rotate(84deg) brightness(96%) contrast(89%)';
	}
}

function resetRatColors() {
	body.style.removeProperty('background-color');
	heading.style.removeProperty('color');
	paragraph.style.removeProperty('color');
	if (rat2) {
		rat2.style.removeProperty('filter');
	}
	if (rat4) {
		rat4.style.removeProperty('filter');
	}
}

function invertButterflyColors() {
	if (!bgLayer) {
		let bodyBg = getComputedStyle(body).backgroundImage;
		bgLayer = document.createElement('div');
		bgLayer.style.position = 'fixed';
		bgLayer.style.inset = '0';
		bgLayer.style.backgroundImage = bodyBg && bodyBg !== 'none' ? bodyBg : 'none';
		bgLayer.style.backgroundSize = 'cover';
		bgLayer.style.backgroundPosition = 'center';
		bgLayer.style.filter = 'sepia(22%) hue-rotate(300deg) saturate(310%) brightness(108%)';
		bgLayer.style.pointerEvents = 'none';
		bgLayer.style.zIndex = '-1';
		body.prepend(bgLayer);
	}
}

function resetButterflyColors() {
	if (bgLayer) {
		bgLayer.remove();
		bgLayer = null;
	}
}

function invertMonkeyColors() {
	body.style.backgroundColor = '#000000';
	heading.style.color = '#e72c2c';
	paragraph.style.color = '#e72c2c';
}

function resetMonkeyColors() {
	body.style.removeProperty('background-color');
	heading.style.removeProperty('color');
	paragraph.style.removeProperty('color');
}

if (horse1) {
	horse1.addEventListener('pointerover', invertHorseColors);
	horse1.addEventListener('pointerout', resetHorseColors);
}

if (horse2) {
	horse2.addEventListener('pointerover', invertHorseColors);
	horse2.addEventListener('pointerout', resetHorseColors);
}

if (horse3) {
	horse3.addEventListener('pointerover', invertHorseColors);
	horse3.addEventListener('pointerout', resetHorseColors);
}

if (rat1) {
	rat1.addEventListener('pointerover', invertRatColors);
	rat1.addEventListener('pointerout', resetRatColors);
}

if (rat2) {
	rat2.addEventListener('pointerover', invertRatColors);
	rat2.addEventListener('pointerout', resetRatColors);
}

if (rat3) {
	rat3.addEventListener('pointerover', invertRatColors);
	rat3.addEventListener('pointerout', resetRatColors);
}

if (rat4) {
	rat4.addEventListener('pointerover', invertRatColors);
	rat4.addEventListener('pointerout', resetRatColors);
}

if (rat5) {
	rat5.addEventListener('pointerover', invertRatColors);
	rat5.addEventListener('pointerout', resetRatColors);
}

if (gif1) {
	gif1.addEventListener('pointerover', invertButterflyColors);
	gif1.addEventListener('pointerout', resetButterflyColors);
}

if (gif2) {
	gif2.addEventListener('pointerover', invertButterflyColors);
	gif2.addEventListener('pointerout', resetButterflyColors);
}

if (gif3) {
	gif3.addEventListener('pointerover', invertButterflyColors);
	gif3.addEventListener('pointerout', resetButterflyColors);
}

if (gif4) {
	gif4.addEventListener('pointerover', invertButterflyColors);
	gif4.addEventListener('pointerout', resetButterflyColors);
}

if (gif5) {
	gif5.addEventListener('pointerover', invertButterflyColors);
	gif5.addEventListener('pointerout', resetButterflyColors);
}

if (gif6) {
	gif6.addEventListener('pointerover', invertButterflyColors);
	gif6.addEventListener('pointerout', resetButterflyColors);
}

if (monkey1) {
	monkey1.addEventListener('pointerover', invertMonkeyColors);
	monkey1.addEventListener('pointerout', resetMonkeyColors);
}

if (monkey2) {
	monkey2.addEventListener('pointerover', invertMonkeyColors);
	monkey2.addEventListener('pointerout', resetMonkeyColors);
}

if (monkey3) {
	monkey3.addEventListener('pointerover', invertMonkeyColors);
	monkey3.addEventListener('pointerout', resetMonkeyColors);
}

if (monkey4) {
	monkey4.addEventListener('pointerover', invertMonkeyColors);
	monkey4.addEventListener('pointerout', resetMonkeyColors);
}

if (monkey5) {
	monkey5.addEventListener('pointerover', invertMonkeyColors);
	monkey5.addEventListener('pointerout', resetMonkeyColors);
}