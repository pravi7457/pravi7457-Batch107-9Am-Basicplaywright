let cricketer1 : string[] = ["kholi", "rohit", "sachin", "hardhik", "bumhra", "pant", "surya,"];

//let cricketer2 : string[] = cricketer1.reverse();

let fancynum : number[] =[44, 96, 39, 1, 47, 54, -23 ];

let cricketer3 : string[] = cricketer1.sort();
 
let newdata : number[] = fancynum.sort();

console.log(cricketer3);
console.log(newdata);

let reversenew : number[] = newdata.reverse();
console.log(reversenew);
//
let fancynum1 : number[] =[44, 96, 39, 1, 47, 54, -23 ];
//map

let newdata1 : number[] = fancynum.map( k => k+5);

console.log(newdata1);

//filter
let filterfour = fancynum.filter( s => s%4 != 0);

console.log(filterfour);
