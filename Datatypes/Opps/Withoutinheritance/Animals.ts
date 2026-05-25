class Lion

{
   Lname : string = "Hai iam king of the forest"


lionrole()

{
   console.log("The lion Role is : " +this.Lname)

}

}

class cub
{

Cname : string = "Hai iam the princess of the forest"

Cubrole()
{
   console.log("The cub rolr is : " +this.Cname);
    
}

}

let A = new Lion();
A.lionrole();

let B = new cub();
B.Cubrole();


