// ## IF-ELSE PROBLEMS

// 1. ACCEPT TWO NUMBER AND PRINT THE GREATEST BETWEEN THEM

let a = prompt(Number("Enter first no"));
let b = prompt(Number("Enter second no"));


if (a==b){
   console.log("both are equal");
} else if (a>b) {
    console.log("A is greater");
}else{
    console.log("B is greter");
}

// 2. ACCEPT AN INTEGER AND CHECK WHETHER IT IS AN EVEN NUMBER OR ODD

let n = prompt(Number("Enter number"));

if (n==0) {
    console.log("No is Zero");
} else if (n%2==0) {
    console.log("Even Number");
} else { 
   console.log("Odd Number");
}

// 3. ACCEPT NAME AND AGE FROM THE USER. CHECK IF THE USER IS A VALID VOTER OR NOT

let name = prompt("Enter your name");
let age = prompt(Number("Enter your age"));

if (age>=18){
    console.log("You are Valid Voter");
} else {
    console.log("You are not a Valid Voter");
}

// 4. ACCEPT THREE NUMBER AND PRINT GREATEST AMONG THEM

let a = prompt(Number());
let b = prompt(Number());
let c = prompt(Number());

if(a=b=c){
    console.log("all three are equal")
}else if((a>b) && (a>c)){
    console.log("A is greatest among all");
}else if ((b>a) && (b>c)){
    console.log("B is greatest among all");
}else if ((c>a) && (c>b)){
    console.log("C is greatest among all")
}


// 5. ACCEPT A YEAR AND CHECK IF IT A LEAP YEAR OR NOT

let year = 1700;

if ((year%4==0 && year%100!=0) || (year%400==0)){
    console.log("leap year");
}else {
    console.log("not a leap year");
}


