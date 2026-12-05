import input from './1-input.txt';
const output = {}
const parsed = input.trim().split('\n');
for (let item of parsed) {
	output[item] = (output[item] ?? 0) + 1;
}
console.log(Object.entries(output).sort((a, b) => a[1] > b[1]).slice(0,3).reduce((acc, curr) => acc * Number(curr[0]), 1))
