function greet(name: string): string {
  return `Hello, ${name}! Welcome to Typescript`;
}
console.log(greet("Bushra"));

let age: number = 29;
let newName: string = "Bushra";
let isStudent: boolean = true;

// age = "twenty"
let result = `Her name is ${newName} and she is ${age} years old`;
console.log(result)


function addNumbers(a: number, b: number) : number {
    return a + b
}

console.log(addNumbers(3, 4))