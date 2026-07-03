const number = 7;

console.log('Multiplication table using for loop:');

for (let i = 1; i <= 10; i++) {
  console.log(`${number} x ${i} = ${number * i}`);
}

console.log('Multiplication table using while loop:');

let i = 1;

while (i <= 10) {
  console.log(`${number} x ${i} = ${number * i}`);
  i++;
}