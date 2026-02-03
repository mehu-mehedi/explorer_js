// for.....of loop
// const fruits = ['apple', 'mango', 'jam', 'water-melon'];
// for ( const fruit of fruits){
//     console.log(fruit)
// }

// while loop
// let n = 0 ;
// while(n < 10){
//     console.log(n)
//     n++;
// }
// let n = 1 ;
// let sum = 0;
// while( n <= 10){
//     // console.log(n);
//     if( n % 2 === 0){
//         console.log('odd Number is :',n)
//         sum = sum + n;
//         console.log('odd sum is:',sum)
//     }
//     n++;
// }
// let sum = 0;
// for(let i = 10; i >= 1; i--){
//     console.log('Number is',i)
//     sum = sum + i ;
    
// }
// console.log('sum is ',sum)
// let sum = 0 ;
// for(let i = 1; i <= 100; i++){
//     sum = sum + i;
    
    
//     if(sum > 100){
//     break;
//     }
// }
// console.log('Sum is:',sum)

// }
let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum += i;
  console.log("i =", i, "sum =", sum);

  if (sum >= 90) {
    console.log("Sum 100 হয়ে , loop closed");
    break;
  }
}
