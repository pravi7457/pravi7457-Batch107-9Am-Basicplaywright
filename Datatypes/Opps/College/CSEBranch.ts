class secondyear
{

  stdcount : number = 55;

  static sirname : string = "v. sanker";

  stdpresent()

  {
    let stdgirls = 16
    
    console.log("The girls present in the class : " + stdgirls);
    
  }

   stdabsent()

   {
      
     let stdgirls =7;

     console.log("The girls absent in the class : " + stdgirls);


   } 

}

let H = new secondyear();

console.log("The total student count in the class is : " + H.stdcount);

H.stdpresent();

console.log("The professor name is : " + secondyear.sirname);