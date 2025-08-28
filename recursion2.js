//print even numbers from 1 to N 
// function even(n,i = 2 ){
//  if(i > n) return;
//  console.log(i);
//  return even(n,i+2);
// }
// even(32)


// product of digits in a number
// function product(num){
//     if(num === 0) return;
//     if(num < 10) return num;
//     return (num % 10) * product(Math.floor(num/10))
// }
// console.log(product(123456))


//reverse a number
// function reverse(num,rev = 0){
//     if(num === 0)return rev;
//     return reverse(Math.floor(num/10),rev * 10 + (num % 10))
// }
// console.log(reverse(23456789))