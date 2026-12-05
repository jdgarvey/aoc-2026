import program from './2-input.txt';
const pattern = 'roygbv';
let waypoint = 'r';
let total = 0;
for (let w of program) {
	console.log(w)
	const currentPosition = pattern.indexOf(waypoint);
	const nextPosition = pattern.indexOf(w);
	const distance = currentPosition >= nextPosition 
		? pattern.length - Math.abs(nextPosition - currentPosition) 
		: nextPosition - currentPosition;
	total += distance;
	waypoint = w;
	console.log(distance)
	console.log(total)
	console.log('================== \n\n')
}	
console.log(total)


