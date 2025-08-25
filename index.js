//console.log('Hello, world');
//console.log("this is a test");



/*Part 1: Variables, alert, prompt, confirm
1. Declare a variable name and assign your name to it. Show it using alert().
2. Ask the user for their age using prompt(). Store it in a variable and display it back using alert().
3. Use confirm() to ask the user: "Do you like JavaScript?". Store the result in a variable and display it in the console.
4. Write a script where you:
    * Use prompt() to ask the user for two numbers.
    * Store them in variables.
    * Perform Arithmetic operations (Add Substract Divide Multiply and Modulo) and show the result in an alert.*/
   
/*   let me = "Priyadharshni"
   alert("Hello, " + me + "!");
    let age = prompt("What is your age?");
    alert("Your age is: " + age); 
    let jss = confirm("Do you like JavaScript?");
    console.log("User likes JavaScript: " + jss);
    let x1 = prompt("Enter the first number:");
    let x2 = prompt("Enter the second number:");
    let sum = +x1 + +x2;
    let substract = x1 - x2;
    let multiply = x1 * x2;
    let divide = x1 / x2;
    let modulo = x1 % x2;
    alert("Sum: " + sum + "\nSubtraction: " + substract +
          "\nMultiplication: " + multiply + "\nDivision: " + divide +
          "\nModulo: " + modulo);   */

         /* Part 2: Conditional Statements
1. Ask the user for a number using prompt(). Check if it’s even or odd, and show the result in an alert.
2. Write a script that asks the user for their marks (out of 100).
    * If marks ≥ 90 → Show "Grade A"
    * If marks ≥ 75 → Show "Grade B"
    * If marks ≥ 50 → Show "Grade C"
    * Otherwise → Show "Fail" */
   
//1
/*let num = prompt("Give any number");

 if(num % 2 == 0){
    alert("The number is even");
 }
  else
    alert("The number is odd");

  //2
 let marks = prompt("Please enter your marks out of 100");

 switch(true){

    case marks >=90 :
        {
            alert("Your grade is A");
            break;
        }

    case marks >=75 :
        {
            alert("Your grade is B");
            break;
        }  
        
    case marks >=50 :
        {
            alert("Your grade is C");
            break;
        }

    default :
        {
            alert("FAIL");
            break;
        }
 } */
 /*. Use prompt() to ask the user for a day number (1–7). 
 Use a switch statement to print the day name (e.g., 1 → Monday). */


/* let days = prompt("Please enter a day number");

 switch(true){

    case days == 1 :
        {
            alert("Sunday");
            break;
        }

    case days == 2 :
        {
            alert("Monday");
            break;
        }  
        
    case days == 3 :
        {
            alert("Tuesday");
            break;
        }
         
    case days == 4 :
        {
            alert("Wednesday");
            break;
        }
    
    case days == 5 :
        {
            alert("Thursday");
            break;
        }
    
    case days == 6 :
        {
           alert("Friday");
            break;
        }

    case days == 7 :
        {
            alert("Saturday");
            break;
        }


    default :
        {
            alert("Enter a number between 1-7");
            break;
        }
 }
*/
 /*4. Use a ternary operator to ask the user for their age.
    * If age ≥ 18 → "You are an adult"
    * Else → "You are a minor" */

/* let age = prompt("Enter your age");

  let result = (age >= 18) ? "You are an adult" : "You are a minor";
  
   alert(result); */


   /*5. Ask the user to enter a password.
    * If the password matches "12345", show "Login Successful".
    * Otherwise show "Wrong Password". */

  /* let password = prompt("Enter password");

   if(password=='12345'){
    
    alert("Login Successful");
   }
   else{
    alert("Wrong Password");
   }  */

    /*6. Ask the user for a number.
    * If the number is positive
        * Check if it’s also even or odd.
    * Else if the number is negative
        * Show "Negative number".
    * Else show "Number is zero". */

    /* let num = prompt("Please enter a number");

    if(num >=1){
        if(num % 2 == 0){
            alert("Number is even");
        }
        else{
            alert("Number is odd");
        }
    }
    else {
        alert("The number is negative", num);
    } */


  /* 7. Ask the user for their age and whether they have a driving license (yes/no).
* If age ≥ 18
    * If license is "yes" → Show "You can drive"
    * Else → Show "You are eligible by age but don’t have a license"
    * Else → Show "You are underage" */

/*let age = prompt("Enter your age");
let license = prompt ("Do you have license yes/no ?");

if(age>=18 && license==="yes"){
    alert("your can drive");
}
else if(age>=18 && license==="no"){
    alert("You are eligible by age but don’t have a license");
}
else{
    alert("you are underage");
} */

/* 8. Ask the user to enter username and password.
    * If username = "admin"
        * If password = "1234" → Show "Welcome Admin"
        * Else → Show "Wrong password"
    * Else → Show "Invalid username"*/

/*const username = prompt("Enter username ");
const password = prompt("Enter password");

if(username==="admin"){
    if(password==="1234"){
        alert("Welcome Admin");
    }
    else{
        alert("Wrong Password");
    }
}
else{
    alert("Invalid username");
} */

/* 1. Rearranging with splice()
    * Start with an array ["pen", "book", "eraser", "scale"].
    * Remove "eraser" and insert "pencil" at the same place.
    * Show the updated array. */

let box = ["pen", "book", "eraser", "scale"];
let xx = box.splice(2,1,"pencil");
console.log(box);

/*2. Finding the maximum
    * Given [10, 45, 67, 23, 89, 12], 
find the largest number using Math.max.apply(null, array). */

let numbers = [10, 45, 67, 23, 89, 12];
let maxi = Math.max.apply(null, numbers);
console.log(maxi);

/*3. String to Array & Back
    * Take a string "apple,banana,orange".
    * Convert it into an array using split().
    * Then convert back into a string "apple | banana | orange" using join().*/

let fruits_str = "apple,banana,orange";
let fruits_ary = fruits_str.split(",");
console.log(fruits_ary);
let final = fruits_ary.join(" | ");
console.log(final);

/* Create an array of 5 colors. Show the 3rd color using its index. */

let colors = ["red", "blue", "green", "black", "yellow"];
console.log(colors[2]);

/*4. Make an array of numbers [10, 20, 30, 40, 50]. Find the position of 30 using */

let number_arr = [10, 20, 30, 40, 50];
let output =number_arr.indexOf(30);
console.log(output);

/*5. Create an array of names ["Amit", "Rahul", "Sneha", "Priya"].
    * Add one more name at the end using push().
    * Remove the first name using shift().
    * Show the final array in the console. */

let names = ["Amit", "Rahul", "Sneha", "Priya"];
names.push("Rose");
names.shift("Amit");
console.log(names);

/* 6. Make an array of numbers [100, 200, 300].
    * Use concat() to add another array [400, 500].
    * Show the new array in the console. */

let nums = [100, 200, 300];
let new_nums = [400, 500];
let end_list = nums.concat(new_nums);
console.log(end_list);

/* 7. Create an array ["HTML", "CSS", "JavaScript"]. 
Use reverse() to reverse the order. Show it in an alert. */

let prog = ["HTML", "CSS", "JavaScript"];
let fin = prog.reverse();
alert(fin);

/*8. Create an array of numbers [2, 4, 6, 8, 10].
 Use every() to check if all numbers are even. */

 let even_ary = [2, 4, 6, 8, 10];
 if (even_ary.every(n => n % 2 === 0)){
    console.log("All are even");
 }else{
    console.log("Some are not even");
 }
 /* 9. Create an array of ages [12, 18, 20, 25]. 
 Use some() to check if there’s at least one person under 18. */

 let age_ary =  [12, 18, 20, 25];
 if(age_ary.some(n => n<18)){
    console.log("yes someone is below 18");
 }
 else{
    console.log("No one is below 18");
 }

 