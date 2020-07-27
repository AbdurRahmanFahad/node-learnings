//async code
setTimeout(() => {
  console.log("It is done!");
}, 2000);
//sync code
console.log("hello");
console.log("hi");
console.log("yes");

//
// const fetchData = () => {
//     const promise = new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve('Done!');
//       }, 1500);
//     });
//     return promise;
//   };

//   setTimeout(() => {
//     console.log('Timer is done!');
//     fetchData()
//       .then(text => {
//         console.log(text);
//         return fetchData();
//       })
//       .then(text2 => {
//         console.log(text2);
//       });
//   }, 2000);
