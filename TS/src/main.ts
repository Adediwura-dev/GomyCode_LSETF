function greet(name: string): string {
  return `Hello, ${name}! Welcome to Typescript`;
}
console.log(greet("Bushra"));

let age: number = 29;
let newName: string = "Bushra";
let isStudent: boolean = true;

// age = "twenty"
let result = `Her name is ${newName} and she is ${age} years old`;
console.log(result);

function addNumbers(a: number, b: number): number {
  return a + b;
}

console.log(addNumbers(3, 4));

let data: unknown = "Hello";

data = 42;

if (typeof data === "string") {
  console.log(data.toUpperCase());
}

// Type Aliases
type userID = string | number;

let myID: userID = "abc-123";
let backup: userID = 8732;
console.log(backup)

// Object Types
// The most common use of the "type" keyword. It defines the exact shape an object must have.

