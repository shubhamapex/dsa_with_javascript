// SHOP DISCOUNT

// AMOUNT --  DISCOUNT
// 0-5000      0%
// 5001-7000   5%
// 7001-9000   10%
// >9000       20%







// BIJLEE BILL

// UNIT  --      PRICE 
// UPTO 100        RS. 4.2/UNIT 
// 101-200         RS. 6/UNIT
// 201-400         RS. 8/UNIT
// >400            RS. 13/UNIT



// FOR LOOP PROBLEMS

// ACCEPT AN INTEGER AND PRINT HELLO WORLD N TIMES 

let n = prompt(Number());

for(let i=0; i < n; i++){
    console.log("HELLO WORLD");
}

// PRINT NATURAL NUMBER UPTO N 

let n = prompt(Number());

for(let i=1; i<=n; i++){
    console.log(i);
}

// REVERSE THE LOOP. PRINT N TO 1

let n = prompt(Number());

for(let i=n; i>=1; i--){
    console.log(i);
}

// TAKE A NUMBER AN INPUT AND PRINT ITS TABLE 

let number = prompt(Number());

for(let i=1; i<=10; i++){
    console.log(`${number} X ${i} = ${number*i}`);
}


// SUM UPTO N TERMS 

let n = prompt(Number());
let sum = 0;

for(let i=1; i<=n; i++){
    sum = sum+i;
}
console.log(sum);


// FACTORIAL OF A NUMBER 

let n = prompt(Number());

let result = 1;

if (n<0){
    console.log(undefined)
}else{
    for(let i=2; i<=n; i++){
    result = (result*i);
}
console.log(result);
}


// PRINT THE SUM OF ALL EVEN & ODD NUMBERS IN A RANGE SEPERATELY 


let range = prompt(Number());
let allEven = 0;
let allOdd = 0;

for(let i=1; i<range; i++){
    if(i%2===0){
        allEven = allEven+i
    }else{
        allOdd = allOdd+i
    }
}
console.log(allEven);
console.log(allOdd);










