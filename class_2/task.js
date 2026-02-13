"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// task 1
var username = "John";
var age = 25;
var isAdmin = false;
var salary = 5000;
// task 4
var city = "London";
var year = 2024;
var isOnline = true;
// here no need to specify the type, TypeScript will infer it based on the assigned value.
// tas 5
// let score = 10; // strore number in score variable
// score = "high"; // this will cause an error because score is declared as a number, and we are trying to assign a string to it. TypeScript will not allow this and will throw a type error.
var score = 10;
score = "high";
// task 6
var userId = 12345;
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
var userDetails = {
    id: 1,
    name: "awais ",
    isAdmin: true,
    phone: "0303945074",
};
// task 10
var product = {
    id: 1,
    name: "Laptop",
    price: 999.99,
    inStock: true,
};
product.description = " A high-performance laptop";
// task 11
var array1 = [1, 2, 3, 4, 5];
var array2 = ["apple", "banana", "cherry"];
var array3 = [true, false, true];
