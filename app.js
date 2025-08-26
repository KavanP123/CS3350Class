const numbers = [1, 2, 3];
[num1, , num3] = numbers

console.log(num1, num3);

const person = {
    name: "cody",
    age: 33
}

const secondPerson ={
    ...person
}

console.log(secondPerson);