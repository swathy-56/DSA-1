//maximum in array
// function max(arr,index = 0 ,lar=-Infinity){
//     if(index == arr.length)return lar;
//     if(arr[index] > lar ){
//         lar = arr[index];
//     }
//     return max(arr,index+1,lar)
// }
// console.log(max([1,5,-2,8,0]))
//--------------------------------------------------------------------------------------------------------------
//minimum in an array
// function min(arr,index = 0,sma = Infinity){
//     if(index == arr.length-1) return sma;
//     if(arr[index] < sma){
//         sma = arr[index];
//     }
//     return min(arr,index+1,sma);
// }
// console.log(min([-7,-8,7,8,0]))
//---------------------------------------------------------------------------------------------------------------

//check if array is palindrome
// function isPalindrome(arr,start = 0,end = arr.length-1){
//     if(start >= end)return true;
//     if(arr[start]!==arr[end])return false;
//     return isPalindrome(arr,start+1,end-1);
// }
// console.log(isPalindrome([1,8,3,2,1]))
//--------------------------------------------------------------------------------------------------------------
//rotate left by one
// function rotateLeft(arr,index = 1,first = arr[0]){
//     if(index == arr.length){
//         arr[arr.length-1] = first;
//         return arr;
//     }
//     arr[index-1] = arr[index];
//     return rotateLeft(arr,index+1,first)
// }
// console.log(rotateLeft([0,4,6,2,3]))
//-------------------------------------------------------------------------------------------------------------
//move zeros to the end
// function moveZeros(arr,index = 0,newArr = []){
//     if(index == arr.length){
//         return fillZero(newArr,arr.length-newArr.length);
//     }
//     if(arr[index]!== 0){
//         newArr.push(arr[index]);
//     }
//     return moveZeros(arr,index+1,newArr);
    
//     function fillZero(arr,count){
//         if(count == 0){
//             return arr;
//         }else{
//             arr.push(0);
//             return fillZero(arr,count-1);
//         }
//     }
// }
// console.log(moveZeros([0,1,0,2,3,4,0]))
//-------------------------------------------------------------------------------------------------------------
//sum of array element
// function sum(arr,index =0){
//     if(index == arr.length)return 0;
//     return arr[index] + sum(arr,index+1);
// }
// console.log(sum([1,2,3,4,5]))
//-------------------------------------------------------------------------------------------------------------
//reverse an array
// function reverse(arr,left =0,right = arr.length-1){
//     if(left >= right) return arr;
//     let temp = arr[left];
//     arr[left] = arr[right];
//     arr[right] = temp;
//     return reverse(arr,left+1,right-1);
// }
// console.log(reverse([1,2,3,4,5]))
//--------------------------------------------------------------------------------------------------------------
//count occurences of a number in an array
// function countOcc(arr,target,index=0){
//     if(index == arr.length)return 0;
//     return (arr[index]== target?1:0)+countOcc(arr,target,index+1);
// }
// console.log(countOcc([1,2,3,5,6,3,5,3],9))
//-------------------------------------------------------------------------------------------------------------
//Check if Array is Strictly Increasing
// function strict(arr,index=0){
//     if(index == arr.length-1) return true;
//     if(arr[index]>=arr[index+1])return false;
//     return strict(arr,index+1);
// }
// console.log(strict([1,2,4,77,78]))
//-------------------------------------------------------------------------------------------------------------
//Remove All Duplicates
// function remove(arr,index=0,seen=[],res=[]){
//     if(index === arr.length)return res;
//     function contains(arr,val,i=0){
//         if(i == arr.length)return false;
//         if(arr[i] == val)return true;
//         return contains(arr,val,i+1); 
//     }
    
//     if(!contains(seen,arr[index])){
//         seen.push(arr[index]);
//         res.push(arr[index]);
//     }
//     return remove(arr,index+1,seen,res);
// }
// console.log(remove([1,2,3,5,4,2,2,1,4,5]))
//---------------------------------------------------------------------------------------------------------------
// to check whether array is sorted
// function sorted(arr,index=0){
//     if(index >= arr.length-1)return true;
//     if(arr[index]>arr[index+1]){
//         return false;
//     }
//     return sorted(arr,index+1);
// }
// let arr=[1,2,3,4,5];
// console.log(sorted(arr))
//---------------------------------------------------------------------------------------------------------------
//linear search in an array
// function linear(arr,tar,index=0){
//     if(index == arr.length)return -1;
//     if(tar == arr[index])return index;
//     return linear(arr,tar,index+1);
// }
// let arr=[1,23,56,6,8];
// let tar = 23;
// console.log(linear(arr,tar))
//----------------------------------------------------------------------------------------------------------------- 