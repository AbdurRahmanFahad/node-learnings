const person = {
  name: "Fahad",
  age: 23,
  greet: function () {
    console.log("hello i am " + this.name);
  },
  greet2: () => {
    console.log("hello i am " + this.name);
  },
};

//"this" in arrow function refers to global scope

person.greet();
person.greet2();

//copy for objects **const newobj = {...oldobj};

const newobj = { ...person };
person.name = "AR";
console.log(newobj);

//destructuring

//normal way
// const printName = (pp) => {
//   console.log(pp.name);
// };

// printName(person);

//efficient way
const printName = ({ name, age }) => {
  console.log(name);
  console.log(age);
};

//more shortcut
// const { name, age } = person;
// console.log(name, age);

printName(person);
