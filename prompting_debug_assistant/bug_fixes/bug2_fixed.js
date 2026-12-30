let required = [1, 2, 3, 4, 5, 6, 7, 8];
let even = [];
for (let i = 0; i < required.length; i++) {
    if (required[i] % 2 === 0) {
        even.push(required[i]);
    } else {
        continue;
    }
}
console.log(even);
console.log(required);
