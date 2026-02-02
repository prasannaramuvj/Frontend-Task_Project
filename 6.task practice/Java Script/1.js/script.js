let a = "1233";
let b = 552004;
let c = 'prasanna';
let f = "12.5";
let g = "56.57565";

let d = String(b);
console.log(typeof d);


//error when change "prasanna" to number 

let e = Number(c);
console.log(e);    //----------------not a number NaN -----------------//




let n = parseFloat(f);
console.log(n);



let y = parseFloat(g).toFixed(2);
console.log(y); //--------------------56.58-----------//

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("enter value: ", (input) => {
    console.log(input);
    readline.close();
});









//----------if else--------//
if(condition){

}
else{

}


//-------------logical operator---------------//

and &&
or ||
not !

//----------------------------------------------//

//---------------strict equality --------------//
== 
====
//---------------------------------------------//


let variable = (condition)? "yes":"no";


