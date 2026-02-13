// type annotation :
// we dynamically pass the type of the data
// let a: number = 100;
// console.log(a);

// type inferences
// let
// typescript decide the type by itself when we don't pass the type
// it will not take the value of other type later if we want to change
// let b = "string";
// // b = 23;
// console.log(b);
// export{}
let array: (string | number | boolean)[] = ["awais khan"];
array = [123];
console.log(array);

let studentDetails: {
  name: string;
  fatherName: string;
  age: number;
  nationality?: string;
} = {
  name: "awais",
  fatherName: "sartaj khan",
  age: 12,
};
studentDetails.nationality = "Pakistani";
console.log(studentDetails);
