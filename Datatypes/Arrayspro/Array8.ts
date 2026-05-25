let cricketer : string [] = ["kholi", "rohit", "sachin", "hardhik", "bumhra", "pant", "surya,"];

let cricketer1 : string [] = ["kholi", "rohit", "sachin", "hardhik", "bumhra", "pant", "surya,"];

console.log(cricketer)
console.log(cricketer.length);

cricketer.unshift("gill");
console.log(cricketer);

cricketer.push("kuldeep");
console.log(cricketer);

cricketer.shift();
cricketer.pop();
console.log(cricketer);

cricketer.splice(2, 4,"shami", "shreyas", );
console.log(cricketer)

cricketer1.slice(2, 4,);
console.log(cricketer1);