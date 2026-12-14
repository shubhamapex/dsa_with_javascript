// SHOP DISCOUNT

// AMOUNT --  DISCOUNT
// 0-5000      0%
// 5001-7000   5%
// 7001-9000   10%
// >9000       20%

// approach-1 

// let amount = prompt(Number());

// if (amount>0 && amount<=5000){
//     console.log(`you will get 0% discount so your finalAmount is ${amount}`);
// }else if (amount>5000 && amount<=7000){
//     console.log(`you will get 5% discount of ${amount*0.05} so your finalAmount is ${amount-(amount*0.05)}`);
// }else if (amount>7000 && amount<=9000){
//     console.log(`you will get 10% discount of ${amount*0.1} so your finalAmount is ${amount-(amount*0.1)}`);
// }else{
//     console.log(`you will get 20% discount of ${amount*0.2} so your finalAmount is ${amount-(amount*0.2)}`);
// }


// approach -2 (optimize code)


// let amount = prompt(Number());
// let dis = 0;

// if (amount>0 && amount<=5000) dis=0;
// else if (amount>5000 && amount<=7000) dis=5;
// else if (amount>7000 && amount<=9000) dis=10;
// else if (amount>9000) dis=20;
// else console.log("invalid input");

// console.log(amount - (dis*amount)/100);



// 2. BIJLEE BILL

// UNIT                   PRICE

// up to 100            Rs. 4.2/unit

// 101-200              Rs. 6/unit

// 201-400              Rs. 8/unit

// more than 400        Rs. 13/unit


// approach - 1

// let unit = prompt(Number());
// let payAmount = 0;

// if (unit>0 && unit<=100){
//      payAmount=unit*4.2;
// }else if (unit>=101 && unit<=200) {
//     payAmount=(100*4.2) + (unit-100)*6;
// }else if (unit>=201 && unit<=400) {
//     payAmount=(100*4.2) + (100*6) + (unit-200)*8;
// }else if (unit>400){
//     payAmount=(100*4.2) +(100*6) + (200*8) + (unit-400)*13;
// }else {
//     console.log("Invaid unit");
// }

// console.log(payAmount);


// approach - 2

let unit = prompt(Number());

let payAmount = 0;

if (unit>400){
    payAmount = (unit - 400)*13
    unit = 400
}

if(unit>=201 && unit<=400){
    payAmount = payAmount - (unit-200)*8
    unit = 200
}

if(unit>=101 && unit<=200){
    payAmount =payAmount - (unit-100)*6
    unit = 100
}

payAmount = payAmount + unit*4.2;
console.log(payAmount);