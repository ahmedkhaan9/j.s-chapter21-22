

// // 1) Create this array:
// // let students = ["Ali", "Hassan", "Usman", "Bilal"];
// // Use a for loop to check whether "Usman" exists in the array.
// // If found, print:
// // Usman is found.
// // Otherwise print:
// // Usman is not found.


//  let students = ["Ali", "Hassan", "Usman", "Bilal"];
//  found = false;

//  for (let i = 0; i < students.length; i++){
//   if ( students[i] === "Usman"){
//     found = true;
//     break;
//   }
//  }
//  if (found){
//   console.log("Usman is found.");
//  }else{
//   console.log("usman is not found");
  
//  }


// //  2) Create this array:
// // let numbers = [10, 20, 30, 40, 50, 60];
// // Use a for loop to search for 40.
// // When 40 is found:
// // Change the flag to true.
// // Use break to stop the loop.
// // At the end, print the value of the flag.
// // Expected output:
// // true

// let numbers = [10, 20, 30, 40, 50, 60];
// let found = false;
// for (let i = 0 ;  i < numbers.length; i++){
//   if (numbers[i] === 40){
//     found = true;
//     break;
//   }
// }
// console.log(found);





// // 3) Create this array:
// // let numbers = [10, -5, 20, -8, 30, -2, 40];
// // Use a for loop.
// // If a number is positive, print:
// // Positive: 10
// // If a number is negative, print:
// // Negative: -5
// // Do this for every number in the array


// let numbers = [10, -5, 20, -8, 30, -2, 40];

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] >= 0) {
//     console.log("Positive: " + numbers[i]);
//   } else {
//     console.log("Negative: " + numbers[i]);
//   }
// }



// // 4) Create:

// // let marks = [85, 45, 72, 30, 90, 55];
// // Use a for loop.
// // For every mark:
// // If the mark is 50 or greater, print "Pass".
// // Otherwise, print "Fail".
// // Example:
// // 85 - Pass
// // 45 - Fail
// // 72 - Pass

// let marks = [85, 45, 72, 30, 90, 55];

// for (let i = 0; i < marks.length; i++) {
//   if (marks[i] >= 50) {
//     console.log(marks[i] + " - Pass");
//   } else {
//     console.log(marks[i] + " - Fail");
//   }
// }



// // 5) Reverse Loop
// // Use a for loop to print numbers from 10 down to 1.
// // Expected output:
// // 10
// // 9
// // 8
// // 7
// // 6
// // 5
// // 4
// // 3
// // 2
// // 1

// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// // 6) Use nested for loops to produce this output:

// // 3 1
// // 3 2
// // 3 3
// // 4 1
// // 4 2
// // 4 3
// // 5 1
// // 5 2
// // 5 3
// // Important: Use one outer loop and one inner loop.
// // This question will test whether they actually understand how nested loops execute.

// for (let outer = 3; outer <= 5; outer++) {
//   for (let inner = 1; inner <= 3; inner++) {
//     console.log(outer + " " + inner);
//   }
//   console.log(""); 
// }

// // 7) Create these two arrays:

// // let students = ["Naeem", "Hassan", "Ahmed"];

// // let subjects = ["HTML", "CSS", "JavaScript"];

// // Use nested for loops to print every student with every subject.
// // Expected output should look like:

// // Naeem - HTML
// // Naeem - CSS
// // Naeem - JavaScript

// // Hassan - HTML
// // Hassan - CSS
// // Hassan - JavaScript

// // Ahmed - HTML
// // Ahmed - CSS
// // Ahmed - JavaScript

// let students = ["Hassan", "Ali", "Ahmed"];
// let subjects = ["HTML", "CSS", "JavaScript"];

// for (let i = 0; i < students.length; i++) {
//   for (let j = 0; j < subjects.length; j++) {
//     console.log(students[i], subjects[j]);
//   }
// }




// let students = ["Hassan", "Ali", "Ahmed"];
// let day = ["Monday", "Tuesday", "Wednesday"];

// for (let i = 0; i < students.length; i++) {
//   for (let j = 0; j < day.length; j++) {
//     console.log(students[i], day[j]);
//   }
// }


// for (let i = 1; i <= 10; i++) {
//     for (let j = 1; j <=10; j++) {
//     }
//   }

// for (let i = 0; i <= 5; i++) {
//     for(let j = 0; j <= 3; j++){

//     }
// }
// // console.log(i, j);

//   for (let i = 0; i <= 10; i++) {
//     for (let j = 0; j <= 10; j++) {
//       console.log(i, j);
//     }
//   }


 for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(i + "   x   " + j + "   =   " +(i*j) );
  }
}