let family : string[] = ["mother", "father", "brother", "Sister", "uncle", "aunty","boy", "Girl",];

let family1: string[] = ["mother", "father", "brother", "Sister", "uncle", "aunty","boy", "Girl",];

let family2: string[] = ["mother", "father", "brother", "Sister", "uncle", "aunty","boy", "Girl",];







console.log(family);

console.log(family.length);

family.unshift("son");
console.log(family);

family.push("daughter");
console.log(family);

family.shift();
family.pop();
console.log(family);

family.splice(2,4);
console.log(family);

family1.splice(4);
console.log(family1);

family2.splice(2, 2, "grandmother","grandfather",);
console.log(family2);

family2.slice(2,4);
console.log(family2)

