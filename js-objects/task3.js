const car1 = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022
};

const car2 = {
    brand: "Volkswagen",
    model: "Tiguan",
    owner: "Oleksandra"
};

const car3 = {
    ...car1,
    ...car2
};

console.log(car3);