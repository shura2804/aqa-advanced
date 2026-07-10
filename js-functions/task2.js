function isAdult(age) {
  return age >= 18;
}

const firstResult = isAdult(25);
const secondResult = isAdult(15);

console.log("Is 25-year-old person an adult?", firstResult);
console.log("Is 15-year-old person an adult?", secondResult);