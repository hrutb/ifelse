//if-else 

let a =30
let b = 50 
let c =70 

if(a>b && a>c){
     console.log("a have greater value " , a )

    }else if(b>a && b>c ){
     console.log("b have greater value", b)

    }else {
 //           console.log(`C have greater value : ${c}`)      
} 







let hr = new Date().getHours()
console.log(hr);

if(hr<12){
     console.log("Good morning")

}else if(hr<17){
     console.log(`Good evening `)

}else{
     console.log("Good night ");
     
}
 






let weight = 70  //kg
let height =1.78 //meter 
let bmi = weight /(height * height) 
let weighStatus  

if(bmi <18){
     weighStatus  =`UnderWeight : ${bmi}`;

}else if(bmi >18 && bmi<=24.5){
    weighStatus = `Healthy Weight: ${bmi}`;
      
 }else if(bmi>24.5 && bmi< 30){
     weighStatus  =`Overwight: ${bmi} `
 
} else{

     weighStatus  ='Obesity'
 } 
   
 console.log(weighStatus) 







 //Ternary operator 

 // (Condition) ? expression1(true) : expression2(false)
  let age =10 
 let text = (age >18) ? `adult`:`minor` 
 console.log(text);
 



 ;

 //Switch Statements 

   switch (new Date().getDay()){ // Gives  0 to 6 values for day respectively
           case 0 :
              day ="This is sunday"
           break; 
           
           case 1 :
              day ="This is Monday"
           break; 
           
           case 2 :
              day ="This is Tuesday"
           break;
         
           case 3 :
              day ="This is Wednesday"
           break; 
           
           case 4 :
              day ="This is Thursday"
           break;

           case 5 :
              day ="This is Friday"
           break;

           case 6 :
              day ="This is Saturday"
           break;

   } 
   console.log(day);
   


   


//switch example 

