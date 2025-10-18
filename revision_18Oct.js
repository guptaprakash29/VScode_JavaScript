/*
let arr = ["Apple", "Mango", "Banana", "Grapesh"];
function getElement(arr, position) {
  return arr[position - 1];
}
console.log(getElement(arr, 3));

function gettingPrimeNumber(num) {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
// console.log(gettingPrimeNumber(3));
// console.log(gettingPrimeNumber(20));
// console.log(gettingPrimeNumber(35));
// console.log(gettingPrimeNumber(7));

let num = 2;
let i = 0;
while (i < 5) {
  if (gettingPrimeNumber(num)) {
    console.log(num);
    i++;
  }
  num++;
}

for (let i = 10; i > 0; i--) {
  console.log(i);
}
*/
let arr1 = [1, -6, 5, 7, -98];
for (let i = 0; i < arr1.length; i++) {
  if (arr1[i] < 0) {
    continue;
  }
  console.log(arr1[i]);
}

let arr2 = ["Full", "Stack", "JAVA", "Developer", "!"];
console.log(arr2);
// let newArr=arr2.join();
let newArr=arr2.join(" ");
console.log(newArr);

let newArr2='';
for(let i=0;i<arr2.length;i++){
newArr2+=arr2[i]+'    ';
}
console.log(newArr2);

