//first non repeating /unique element
// function firstUnique(arr){
//     const map = new Map();
//     for(let num of arr){
//         map.set(num,(map.get(num)||0)+1);
//     }
//     for(let num of arr){
//         if(map.get(num)===1)return num;
//     }
//     return -1;
// }
// console.log(firstUnique([4, 5, 1, 2, 0, 4]))
// Time: O(n)
// Space: O(n)



//Second largest in an array
// function second(arr){
//     let max = -Infinity;
//     let second = -Infinity;
//     for(let num of arr){
//         if(num > max){
//             second = max;
//             max = num;
//         }else if(num > second && num!= max){
//             second = num;
//         }
//     }
//     return second;
// }
// console.log(second([8, 5, 1, 2, 0, 4]))
// Time: O(n)
// Space: O(1)



//third largest
// function third(arr){
//     let max = -Infinity; 
//     let second = -Infinity;
//     let third = -Infinity;
//     for(let num of arr){
//         if(num > max){
//             [max,second,third]=[num,max,second];
//         }else if(num > second && num < max){
//             [second,third] = [num,second];
//         }else if(num > third && num < second){
//             third = num;
//         }
//     }
//     return third!== -Infinity?third:-1;
// }
// console.log(third([1,2,3,7,5,4,87]));
// Time: O(n)
// Space: O(1)



// Remove Duplicates from an Array
// function removeDuplicates(arr){
//     return [...new Set(arr)];
// }
// console.log(removeDuplicates([1,2,1,4,5,7,0,6,0,4]))
// Time: O(n)
// Space: O(n)



//Rotate an Array K Times
// function rotate(arr,k){
//     k = k % arr.length;
//     return [...arr.slice(-k),...arr.slice(0,k)]
// }
// console.log(rotate([1,3,5,6,78],3))
// Time: O(n)
// Space: O(n)



// function rotate(arr,k){
//     const n = arr.length;
//     if(n === 0)return;
    
//     k = k % n;
    
//     function reverse(start,end){
//       while(start < end){
//           [arr[start],arr[end]]=[arr[end],arr[start]];
//           start++;
//           end--;
//       }
//     }
//     reverse(0,n-1);
//     reverse(0,k-1);
//     reverse(k,n-1);
//     return arr;
// }
// console.log(rotate([1,3,5,6,78],3))
//Time: O(n)
// Space: O(1)



//find max and min in an array
// function find(arr){
//     let min = arr[0] ,max = arr[0];
//     for(let num of arr){
//         if(num > max){
//             max = num;
//         }
//         if(num < min){
//             min = num;
//         }
//     }
//     return {max,min};
// }
// console.log(find([1,2,34,21,4,8,0]))
// Time: O(n)
// Space: O(1)


//first and last occurance of an element
// function occur(arr,target){
//     let first = -1,last = -1;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]== target){
//             if(first == -1){
//                 first = i;
//             }
//               last =i;
//         }
//     }
//     return [first,last]
// }
// console.log(occur([1,2,3,5,7,2,7,8],2))
// Time: O(n)
// Space: O(1)



//Occurrence Count of a Given Element
// function count(arr,target){
//     let count =0;
//     for(let num of arr){
//         if(num == target){
//             count++
//         }
//     }
//     return count;
// }
// console.log(count([1,2,3,4,2,4,2,8],2));
// Time: O(n)
// Space: O(1)



//count of a particular number in the elements of an array
// function count(arr){
//     return arr.map(num=>num.toString().split('').filter(d=>d === '3').length);
// }
// console.log(count([123,345,33453,12343]));


//Check if target exists in 2D array
// function search(matrix,target){
//     for(let row of matrix){
//         if(row.includes(target))return true;
//     }
//      return false;
// }
// let matrix=[
//     [1,2,3],
//     [23,45,76],
//     [7,9,78]
//     ];
// console.log(search(matrix,74))

