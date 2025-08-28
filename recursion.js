// //find factorial using recursion
// function factorial(n){
//     if(n === 0) return 1;
//     return n * factorial(n-1)
// }
// console.log(factorial(5))


//print numbers from n to downwards
// function countDown(n){
//     if(n===0)return;
//     console.log(n);
//     countDown(n-1);
// }
// countDown(6)


// print up to n
// function count(n){
//     if(n<0)return;
//     console.log(n);
//     count(n-1)
// }
// count(7);


//print sum of digits
// function sum(n){
//     if(n==0)return 0;
//     return (n % 10) + sum(Math.floor(n/10));
// }
// console.log(sum(52345678))


//power of number using recursion
// function power(a,b){
//     if(b==0)return 1;
//     return a * power(a,b-1);
// }
// console.log(power(2,3))



//reverse a string 
// const str = 'javascript';
// function reverse(str){
//     if(str.length === 0){
//         return '';
//     }
//     console.log(str.slice(1))
//     return reverse(str.slice(1)) +str[0]
// }
// console.log(reverse(str));



//palindrome
// function palindrome(str){
//     if(str.length <= 1) return true;
//     if(str[0] !== str[str.length-1])return false;
    
//     return palindrome(str.slice(1,-1))
    
// }
// console.log(palindrome('malayalam'));
// console.log(palindrome('hello'))

// function isPalindrome(str){
//     function check(start,end){
//         if(start >= end) return true;
//         if(str[start] !== str[end])return false;
//         return check(start+1,end-1)
//     }
//     return check(0,str.length-1);
// }
// console.log(isPalindrome('malayalam'));
// console.log(isPalindrome('hello'));

// function isPalindrome(str,start=0,end=str.length-1){
//     if(start >= end)return true;
//     if(str[start] !== str[end])return false;
//     return isPalindrome(str,start+1,end-1);
// }
// console.log(isPalindrome('malayalam'))


//Print numbers from 1 to N
// function print(n,i=1){
//     if(i > n)return;
//     console.log(i);
//     print(n,i+1);
// }
// print(34);


// Print numbers from N to 1
// function print(n){
//     if(n < 0)return;
//     console.log(n);
//     return print(n-1);
// }
// print(22)

//Sum of first N natural numbers
// function sum(n){
//     if(n == 0)return 0;
//     return n + sum(n-1);
// }
// console.log(sum(10))


//Count number of digits in a number
// function count(n){
//     if(n ===0)return 0;
//     return 1+ count(Math.floor(n/10));
// }
// console.log(count(345678))


//revrese a string
// function reverse(str,left=0,right =str.length-1){
//     if(left >= right)return str;
//     let arr = str.split('') ;
//     [arr[left],arr[right]] = [arr[right],arr[left]];
//     return reverse(arr.join(''),left +1,right -1)
// }
// console.log(reverse('javascript'))


// finding max of array
// function max(arr,index = 0){
//     if(index == arr.length-1)return arr[index];
//     return Math.max(arr[index],max(arr,index + 1));
// }
// console.log(max([1,7,5,6,4,39,8]))



// reverse an array
// function reverse(arr,index = 0){
//     if(index >= Math.floor(arr.length/2))return arr;
    
//     let temp = arr[index];
//     arr[index] = arr[arr.length-1-index];
//     arr[arr.length-1-index] = temp;
    
//      return reverse(arr,index+1);
// }
// console.log(reverse([1,2,3,4,5,7]))




