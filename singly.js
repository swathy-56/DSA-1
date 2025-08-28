class Node{
    constructor(data){
        this.data = data;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head = null;
    }
    
    addFirst(data){
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }
    
    search(target){
        let current = this.head;
        let count =0;
        while(current){
            if(current.data == target){
                return count;
            }else{
                count++;
                current = current.next;
            }
        }
    }
    
    addLast(data){
        const newNode = new Node(data);
        if(!this.head){
            this.head = newNode;
            return;
        }
        let current = this.head;
        while(current.next){
            current = current.next;
        }
        current.next = newNode;
    }
    
    
    
    size(){
        let current = this.head;
        let count = 0;
        while(current){
            count++;
            current = current.next;
        }
        return count;
    }
    
    
    
    addAt(index,data){
        if(index<0||index>this.size()){
            return console.log('invalid index');
        }
        const newNode = new Node(data);
        if(index === 0){
            newNode.next = this.head;
            this.head = newNode;
            return;
        }
        let current = this.head;
        for(let i=0;i<index-1;i++){
             current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        
    }
    
    
    
    atMiddle(){

        if(!this.head){
            return console.error("The linked list is empty")
        }
      

        let slow = this.head;
        let fast = this.head;

       while(fast != null && fast.next != null){
        slow = slow.next;
        fast = fast.next.next;
       }
        console.log("Middle:",slow.data)
    }
    
    
    
    sum(){
        if(!this.head){
            return console.log('linked list is empty');
        }
        let slow = this.head;
        let fast = this.head;
        if(fast!=null && fast.next!=null){
            slow = slow.next;
            fast = fast.next.next;
        }
        console.log('sum:',slow.data + fast.next.data);
    
    }
    
    
    
    beforeIndex(index,data){
        if(index<0||index>this.size()){
            return console.log('invalid index');
        }
        const newNode = new Node(data);
        if(index ==  0){
            newNode.next = this.head;
            this.head = newNode;
            return;
        }
        let current = this.head;
        for(let i=0;i<index-2;i++){
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
    }
   
   
   afterValue(value,data){
       if(!this.head){
           return console.log('linked list is empty');
       }
       let current = this.head;
       const newNode = new Node(data);
       while(current){
           if(current.data == value){
               newNode.next = current.next;
               current.next = newNode;
               return;
           }
           current = current.next;
       }
   }
   
   
   deleteIndex(index){
       if(!this.head){
           return console.log('linked list is empty')
       }
       if(index<0 ||index>this.size()){
           return console.log('invalid index');
       }
       
       let current = this.head;
       for(let i=0;i<index-1;i++){
           current = current.next;
       }
       current.next = current.next.next;
   }
   
  deleteValue(value){
      let current = this.head;
      while(current.next){
          if(current.next.data == value){
              current.next = current.next.next;
              return;
          }
          current = current.next;
      }
  }
  
  deleteDuplicate(){
      if(!this.head){
          return console.log('linked list is empty');
      }
      let current = this.head;
      while(current!==null && current.next!==null){
          if(current.data === current.next.data){
              current.next = current.next.next;
          }else{
              current = current.next;
          }
      }
  }
  
  
deleteDuplicate(){
      if(!this.head){
          return console.log('linked list is empty');
      }
      let set  = new Set();
      let current = this.head;
      set.add(current.data);
      while(current!==null && current.next!==null){
          if(set.has(current.next.data)){
              current.next = current.next.next;
          }else{
              current = current.next;
              set.add(current.data);
          }
      }
  }

  reverse(){
      let prev = null;
      let current = this.head;
      while(current){
          let nextNode = current.next;
          current.next = prev;
          prev = current;
          current = nextNode;
      }
      this.head = prev;
  }
   
    print(){
        let current = this.head;
        while(current){
            console.log(current.data)
            current = current.next;
        }
    }
}

const linked = new LinkedList();
linked.addFirst(67);
linked.addFirst(68);
linked.addFirst(68);
linked.addLast(69);
linked.atMiddle()
linked.addAt(0,0);
linked.sum();
console.log(linked.search(47))
linked.beforeIndex(2,54)
linked.afterValue(54,34)
linked.deleteIndex(3)
linked.deleteValue(54)
linked.deleteDuplicate();
linked.reverse();
linked.print();