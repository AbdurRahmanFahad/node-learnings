const myarray = ["Fahad", 3, 3.33, { name: "Fahad", age: 23 }];

for (let i of myarray) {
  console.log(i);
}

const newarray = myarray.map((hello) => "Object: " + hello);
console.log(newarray);
//copies by value
const anotherarray = newarray.slice();

//another way
const copiedarray = [...newarray];
//works for objects **const newobj = {...oldobj};

console.log(anotherarray);
newarray.push("another");
console.log(newarray);
