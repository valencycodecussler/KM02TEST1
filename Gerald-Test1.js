
//Write a JavaScript program that loops through an array: [78,7,2,3,1000,0,10] and test if  the values are odd or even:
//let MyArray = [78,7,2,3,1000,0,10];
//for (value in MyArray % 2 === 0) {
  //  let value = MyArray;
   // console.log(value + "is even");
//} else{
  //  console.log(value + "is odd")
//};

//Write a JavaScript program that stores your favourite programming language in a variable called favLang and prints the following sentence using that variable:
// let favLang = "JavaScript";
// console.log("My favourite language is:" + favLang);


// Write a JavaScript Function that:

// 1.  Stores two numbers in variables.

// 2.  Calculates the product (multiplication) of the two numbers.

// 3.  Displays the result in the format:  The product of 4 and 5 is: 20

// let num1 = 4;
// let num2 = 5;
// let Product = num1*num2;
// console.log("The product of 4 and 5 is :" + Product);


//Write a JavaScript program using a for loop that prints the 3 times table from 3 to 30 in the following format:

// let ProductArray = [1,2,3,4,5,6,7,8,9,10];
// for (let i = 0; i < ProductArray; i++) {
//     const element =[i];
    
// console.log(element);
// }

// let StudentMark = 72;
// if (StudentMark >= 75){
// console.log("Grade:Distinction");
// } else if(StudentMark >60){
// console.log("Grade:Merit");
// }else if(StudentMark >= 50){
// console.log("Grade:Pass");
// } else if(StudentMark < 50){
// console.log("Fail");
// };




// Write a JavaScript function called growToTarget that:

// 1.  Takes a starting value (start_value) as a parameter.

// 2.  Uses a while loop to keep adding 50 to the value on each iteration.

// 3.  Logs the current value on each step.

// 4.  Stops when the value reaches or exceeds 500.

// 5.  After the loop, prints: 'Target reached! Final value: X'

function growToTarget(startvalue){
   while (startvalue <= 500   ) {
              startvalue+=50;
              console.log(startvalue);
           
   } 
} 


console.log(growToTarget(25));


const products = [

  { name: 'Laptop',     price: 12000 },

  { name: 'Mouse',      price: 350   },

  { name: 'Monitor',    price: 4500  },

  { name: 'Keyboard',   price: 800   },

  { name: 'Headphones', price: 1200  },

];

function findPriceRange(){
   products.forEach(element => {
    let prices = element.price;
     let MaximumPrice= Math.max(prices);
     let MinimumPrice = Math.min(prices);
   });
}
console.log(findPriceRange());
// Write a function called findPriceRange that:

// 1.  Loops through all the product objects.

// 2.  Finds and stores the most expensive product.

// 3.  Finds and stores the cheapest product.

// 4.  Prints both results in the format below.