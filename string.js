//to reverse a string
function reverse(str,index=0){
    if(index == str.length)return "";
    return reverse(str,index+1)+str[index];
}
console.log(reverse('hello'))



// check if a string is palindrome
function isPalindrome(str,start=0,end=str.length-1){
    if(start >= end) return true;
    if(str[start]!== str[end])return false;
    return isPalindrome(str,start+1,end-1);
}
console.log(isPalindrome('mebayalam'))



//replace all space in a string with hyphen
function replace(str,index=0,res=''){
    if(index == str.length)return res;
    let ch = str[index];
    if(ch == ' ')ch = '-';
    return replace(str,index+1,res+ch);
}
console.log(replace('hello world'))



//remove a specific char from string
function remove(str,tar,index=0,res=''){
    if(index == str.length )return res;
    if(str[index]!== tar){
        res +=str[index];
    }
    return remove(str,tar,index+1,res);
}
console.log(remove('swathi','w'))



//remove duplicate from a string
function duplicate(str,index=0,seen={},res=''){
    if(index == str.length)return res;
    let ch = str[index];
    if(!seen[ch]){
        seen[ch]=true;
        res +=ch;
    }
    return duplicate(str,index+1,seen,res)
}
console.log(duplicate('banana'))


//freq in str
function frequency(str,index=0,freq={}){
    if(index == str.length)return freq;
    let ch = str[index];
    if(!freq[ch]){
        freq[ch]=1;
    }else{
      freq[ch]+=1;  
    } 
    return frequency(str,index+1,freq);
}
console.log(frequency('qwertyuqwerty'))