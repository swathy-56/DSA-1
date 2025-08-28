//print even numbers in the array
function even(arr,index=0,res=[]){
    if(index == arr.length) return res;
    if(arr[index] % 2 ==0){
        res.push(arr[index]);
    }
    return even(arr,index+1,res);
}
console.log(even([1,2,76,34,23]))


//reversing an array
function reverse(arr,start=0,end=arr.length-1){
    if(start>=end)return arr;
    let temp = arr[start];
    arr[start]= arr[end];
    arr[end]= temp;
    return reverse(arr,start+1,end-1);
}
console.log(reverse([1,2,4]))


//sum of all elements
function sum(arr,index =0,res=0){
    if(index == arr.length)return res;
    res+=arr[index];
    return sum(arr,index+1,res);
    
}
console.log(sum([1,2,3,4,5]))


//remove duplicate from an array
function remove(arr,index=0,res=[]){
    if(index == arr.length)return res;
    if(!res.includes(arr[index])){
        res.push(arr[index]);
    }
    return remove(arr,index+1,res);
}
console.log(remove([1,2,1,3,1,3,5]))



