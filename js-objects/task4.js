const person = {
    firstName: "Petro",
    lastName: "Poroshenko",
    age: 60
};

person.email = "roshen@gmail.com";

delete person.age;

console.log(person);