// let arr=[1,2,3,6,8];
// let tar=2

// function binary(arr,tar){
//     let start =0;
//     let end = arr.length-1;
//     while(start < end){
//             let middle = Math.floor((start+end)/2);
//         if(arr[middle]== tar){
//             return true;
//         }else if(tar < arr[middle]){
//             end = middle -1;
//         }else{
//             start = middle+1;
//         }
//     }
//     return false;
// }
// console.log(binary(arr,tar))
//let arr=[1,2,-1,3,4];
// function minimum(arr,index=0){
//     if(index == arr.length-1)return arr[index];
//     return Math.min(arr[index],minimum(arr,index+1));
// }


// function minimum(arr,index=0){
//     if(index == arr.length-1)return arr[index];
//     const newmin = minimum(arr,index+1);
//     if(arr[index]<newmin){
//         return arr[index];
//     }else{
//         return newmin;
//     }
// }
// console.log(minimum(arr))














