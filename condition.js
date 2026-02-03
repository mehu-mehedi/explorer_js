// const totalBill = 400;
// if (totalBill >= 500){
//     console.log('Customer given a free coke');
// }
// else {
//     console.log('customer will be pay to coke bill ');
// }

// problem 2
//  const height = 1.79 ;
//  const weight = 82;
//  const bmi = weight / (height ^ 2);
//  console.log("Your BMI is:",bmi.toFixed(2));
//  if(bmi < 18.5 ){
//     console.log('you are under weight.');
//  }
//  else if (bmi >= 18.5 && bmi <= 24.9){
//     console.log('you are normal .');
//  }
//  else if (bmi >= 25 && bmi <= 29.9) {
//     console.log('you are overweight !');
//  }
//  else{
//      console.log('you are obese');
//  }

// problem 3

// const subjectMark = 10 ;
// if (subjectMark >= 80 && subjectMark <= 100){
//     console.log ('A+');
// }
// else if (subjectMark >= 70 && subjectMark < 80){
//     console.log ('A');
// }
// else if (subjectMark >= 60 && subjectMark < 70){
//     console.log ('A-');
// }
// else if (subjectMark >= 50 && subjectMark < 60){
//     console.log ('B');
// }
// else if (subjectMark >= 40 && subjectMark < 50){
//     console.log ('C');
// }
// else if (subjectMark >= 33 && subjectMark < 40){
//     console.log ('D');
// }
// else if (subjectMark >= 0 && subjectMark < 33){
//     console.log ('F');
// }
// else{
//     console.log('so bad');
// }

// problem 4 (nested if/ else)
// const friendScore = 39;
// const meScore =90;
// if ( meScore >= 81 && meScore <= 100 ){
//    if( friendScore >= 81 && friendScore <= 100){
//         console.log('Go for Launch');
//     }
//     else{
//         if(friendScore >=60 && friendScore <= 80){
//             console.log('Good Luck next time');
//         }
//         else{
//            if(friendScore >=40 && friendScore < 60){
//                 console.log('keep your friends messege unseen !')
//            }
//            else {
//                 console.log ('Friend Block')
//            } 
//         }
//     }
// }
// else{
//     console.log ('Go to home and sleep !');
// }

// problem 5

// const num1 = 8;
// const num2 = 28;



// if (num1 > num2){
//     const result = num1 * num2 ;
//     console.log(result);
// }
// else{
//     const result2 = num1 + num2 ;
//     console.log(result2)
// }


// problem 6
// const ticket = 800;
// const age = 22;
// const isStudent = false;
// if(age < 10) {
//     console.log('ticket free !');
    
// }
// else if (isStudent){
//     // discount 50%
//     const discount = ticket * 50 / 100;
//     const discountPrice = ticket - discount;
//     console.log(discountPrice);

// }

// else if ( age >= 60){
//     // discount 15%
//     const discount = ticket * 15 / 100;
//     const discountPrice = ticket - discount;
//     console.log(discountPrice);
// }
// else {
//     console.log('you will pay full tk of ticket :', ticket)
// }