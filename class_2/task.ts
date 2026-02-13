// task 1
let username: string = "John";
let age: number = 25;
let isAdmin: boolean = false;
let salary: number = 5000;

// task 4
let city = "London";
let year = 2024;
let isOnline = true;
// here no need to specify the type, TypeScript will infer it based on the assigned value.

// tas 5
// let score = 10; // strore number in score variable
// score = "high"; // this will cause an error because score is declared as a number, and we are trying to assign a string to it. TypeScript will not allow this and will throw a type error.

let score: any = 10;
score = "high";

// task 6
let userId = 12345;
// userId  = "12345"; // this will show an error because userid is declared as a number
userId = 12345; // this is correct because we are assigning a number to userId variable.

// task 7

// let userDetails: {
//   id: number;
//   name: string;
//   isAdmin: boolean;
// } = {
//   id: 1,
//   name: "awais ",
//   isAdmin: true,
// };

// task 8

let userDetails: {
  id: number;
  name: string;
  isAdmin: boolean;
  phone: string;
} = {
  id: 1,
  name: "awais ",
  isAdmin: true,
  phone: "0303945074",
};

// task 10

let product: {
  id: number;
  name: string;
  description?: string;
  price: number;
  inStock: boolean;
} = {
  id: 1,
  name: "Laptop",
  price: 999.99,
  inStock: true,
};
product.description = " A high-performance laptop";

// task 11

let array1: number[] = [1, 2, 3, 4, 5];
let array2: string[] = ["apple", "banana", "cherry"];
let array3: boolean[] = [true, false, true];

export {};
