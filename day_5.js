// SHOP DISCOUNT

// AMOUNT --  DISCOUNT
// 0-5000      0%
// 5001-7000   5%
// 7001-9000   10%
// >9000       20%

let bijleeBill = prompt(Number());

if (bijleeBill>0 && bijleeBill<=5000){
    console.log(`you will get 0% discount so your finalAmount is ${bijleeBill}`);
}else if (bijleeBill>5000 && bijleeBill<=7000){
    console.log(`you will get 5% discount of ${bijleeBill*0.05} so your finalAmount is ${bijleeBill-(bijleeBill*0.05)}`);
}else if (bijleeBill>7000 && bijleeBill<=9000){
    console.log(`you will get 10% discount of ${bijleeBill*0.1} so your finalAmount is ${bijleeBill-(bijleeBill*0.1)}`);
}else{
    console.log(`you will get 20% discount of ${bijleeBill*0.2} so your finalAmount is ${bijleeBill-(bijleeBill*0.2)}`);
}