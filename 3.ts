const a = 4.1;
const b = 2.7;

console.log("=== Задача А ===");
// Цикл от 1.5 до 3.5 с шагом 0.4 (+0.0001 защищает от зависания float)
for (let x = 1.5; x <= 3.5 + 0.0001; x += 0.4) {
    const y = (a * Math.cbrt(x) - b * (Math.log(x) / Math.log(5))) / Math.pow(Math.log10(x - 1), 3);
    console.log(`x = ${x.toFixed(1)} => y = ${y.toFixed(6)}`);
}

// Отдельная точка X1
const x1 = 1.9;
const y1 = (a * Math.cbrt(x1) - b * (Math.log(x1) / Math.log(5))) / Math.pow(Math.log10(x1 - 1), 3);
console.log(`X1 = ${x1.toFixed(1)} => y = ${y1.toFixed(6)}`);


console.log("\n=== Задача B ===");
const points = [2.15, 2.34, 2.74, 3.16];

for (const x of points) {
    const y = (a * Math.cbrt(x) - b * (Math.log(x) / Math.log(5))) / Math.pow(Math.log10(x - 1), 3);
    console.log(`x = ${x.toFixed(2)} => y = ${y.toFixed(6)}`);
}