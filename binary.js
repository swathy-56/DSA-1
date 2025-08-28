// function binary(array,target){
//     let start =0;
//     let end = array.length-1;
    
//     while(start<=end){
//         let middle = Math.floor((start+end)/2);
//         if(target == array[middle]){
//             return middle;
//         }else if(target < array[middle]){
//             end = middle -1;
//         }else{
//             start = middle + 1;
//         }
       
//     }
//      return -1;
// }
//  console.log(binary([1,2,3,4,6,7,8],6))



//binary search using recursion
// function binary(arr,target,left = 0,right = arr.length-1){
//     if(left > right) return -1;
//     const mid = Math.floor((left + right)/2);
//     if(arr[mid]== target)return mid;
//     else if(target < arr[mid]){
//         return binary(arr,target,left, mid -1);
//     }else{
//         return binary(arr,target,mid+1,right);
//     }
// }
// console.log(binary([1,3,6,8,90],8))