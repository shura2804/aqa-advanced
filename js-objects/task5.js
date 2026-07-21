const users = [
    {
        name: "Oleksandra",
        email: "oleksandra@gmail.com",
        age: 36
    },
    {
        name: "Ivan",
        email: "ivan@gmail.com",
        age: 28
    },
    {
        name: "Anna",
        email: "anna@gmail.com",
        age: 31
    }
];

for (const { name, email, age } of users) {
    console.log(name);
    console.log(email);
    console.log(age);
}