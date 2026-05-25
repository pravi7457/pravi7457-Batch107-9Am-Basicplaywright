let colors : string[] = ["blue", "black", "orange", "indigo", "white", "green", "voilet", "grey",];

let colors1 : string[] = ["blue", "black", "orange", "indigo", "white", "green", "voilet", "grey",];

console.log(colors);

colors.splice(3, 3);        //index starts and delete till end

console.log(colors);
 
colors.splice(2, 0,"Grey", "Brown", "Gold", "Silver"); //index start and delete count and adding elements from index

console.log(colors);


