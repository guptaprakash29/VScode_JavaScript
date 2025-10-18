// // Get the current hour
// const hour = new Date().getHours();
// let greeting = "";

// // Decide the greeting
// if (hour >= 5 && hour < 12) {
//   greeting = "Good Morning!";
// } else if (hour >= 12 && hour < 18) {
//   greeting = "Good Afternoon!";
// } else {
//   greeting = "Good Night!";
// }

// // Display it
// console.log(greeting);
// document.querySelector("#greeting").innerHTML = `<h1>${greeting}</h1>`;
// // Initialize click count from localStorage (as number)
// let count = Number(localStorage.getItem("count1") || 0);
// const button = document.querySelector("#button"); // query once only

// function updateButtonAppearance() {
//   // Even (including 0) -> blue, Odd -> green
//   if (count % 2 === 0) {
//     button.style.background = "#1e90ff"; // dodgerblue
//     button.style.color = "white";
//   } else {
//     button.style.background = "#28a745"; // green
//     button.style.color = "white";
//   }
//   button.innerText = count;
// }

// function changeStatus() {
//   count += 1;
//   localStorage.setItem("count1", String(count));
//   updateButtonAppearance();
// }

// // Wire up
// if (button) {
//   button.addEventListener("click", changeStatus);
//   // initialize appearance on load
//   updateButtonAppearance();
// }


let input = "";
while (input !== "exit") {
  input = prompt("Type something (type 'exit' to stop):");
}
