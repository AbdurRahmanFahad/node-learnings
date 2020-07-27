console.log(6 + 9);

//"this" in arrow function refers to global scope

//arrow function way 1
const minus = (a, b) => {
  return a - b;
};

//arrow function way 2
const add = (a, b) => a + b;

//arrow function way 3
const area = (r) => 3.1416 * r * r;

//arrow function way 4
const hello = () => "hello world";

console.log(add(5, 6));
console.log(minus(5, 6));
console.log("Area of circle : " + area(2));
console.log(hello());
