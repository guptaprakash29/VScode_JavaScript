/*let arr = [5, 6];
arr.unshift(4);
arr.push(7);
console.log(arr);
function findNumber(num) {
  for (let i = 0; i < arr.length; i++) {
    if (num === arr[i]) {
      console.log(`Number ${num} - index ${i}`);
      return;
    }
  }
}
findNumber(7);

*/
{
  let arr = ["Apple", "Mango", "Grapesh", "Banana", "Papaya"];
//   arr.splice(start, delete count)
//   let newArr=arr.splice(0,2);
  let newArr=arr.splice(3,1,'Onion','Potato');
//     let newArr = arr.splice(2, 3, "Brinjal");

    console.log(arr);
    console.log(newArr);
}

let arr = ["Apple", "Mango", "Grapesh", "Banana", "Papaya"];
//arr.slice(begin,end);
// let newArr = arr.slice(0, 2);
  let newArr=arr.slice(3,0,'Onion','Potato');

console.log(arr);
console.log(newArr);
