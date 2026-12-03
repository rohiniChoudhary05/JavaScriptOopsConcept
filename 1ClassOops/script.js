//  ? jab code chhota hota hai to  fir ap kuch bhi kar skate ho bina koi guideline follow kiye and jab code bada ho jata hain tab role me aata hain guidelines .
// Ex- ek room ek  person build kar sakta hain
//  naksha :- nahi 
//  architect :- nahi
//  jab bhi bada software banta hai waise code  nahi likhate jaise poore `dom` me apne dekha hai  
// ! Oop
// ? faila hua code:- objects and classes and functions me likhte hai
// modular and scalable and manageable and promise and  reuse bhi hota hai code  esa me and  easy to fix karn tak (sab me  use hota hai oops)

// Object  oriented Concept in javaScript
//  1 . introduction to opps in javaScript 
//  2. understanding classess and objects in javaScript 
//  3. understanding constructor  and ` protypes` -[this keyword   and  call apply  bind]  
//  4. More topic in opps  [class  expression and hosting  and inheritanse , getter and setter ]

// ? Ek person ki details ek sat rakhne ke liye appke pass hai onject 
// ! classes:- blueprint
// class:- saanch 
// constructor:- automatic chalne  wala function hai constructor

// !class ka name har time capital  latter me  hona  jaruri hai
//! class ke andar constructor bana jaruri hai
// ! jab bhi constructor chalta hain
// !this ki value new object hota hai
// ! New ka matlab hain ki empty object 
// !this is value wahi empty object hai
// class BiscuitMaker {
//     constructor(){
//         this.name = "ParleG",
//         this.price = 5
//     }
// }


// console.log( new BiscuitMaker());


// classes bante hai taki hame  har baar ek new object mil jaye 
// classes object ki factory hai
// har time new word ke sat class run karo ghye to ek new Object mile gha
// ! Constructor hamri defult value ko store rkhata hai


// class kitaab{
//     constructor(){
//         this.name = 'science' ;
//         this.price = 1200;
//         this.author = 'Harsh sharma',
//         this.color = "yellow"
//     }
//     pagePalto(){}
//     bookMarkLagoa(){}
//     study(){}
// }

// let k1 = new kitaab()
// let k2 = new kitaab()
// class user{
//     constructor(){
//         this.userName = "harsh" , 
//         this.age = 27;
//         this.email = "harsh123@gmail.com"
//     }
//     eatFood(){}
//     saansLo(){}
// }

//! This :- This ki value likhate waqt nhi chalte waqt decide hoti hai
// constructor ke andar this is  value hoti hai empty object

// !Constructor :- Constructor ek function  jo automatic chalta hai  jaise hi class se naya instance banaya jata hai
// ! ProtoType \


// class Human{
//     constructor(){
//         this.name = 'abcd';
//         this.age = 21
//     }
// }

// Human.prototype.saansLo = function(){
//     console.log("Heyy");
    
// }
// Human.prototype.eatFood = function(){
//     console.log("Hyee Eat Food");
    
// }

// let k1 = new Human()
// let k2 = new Human()


class Remote{
    constructor(product , price , color){
        this.product =product;
        this.price = price;
        this.color= color
    }
    powerOn(){
        console.log("The machine is On Now");
        
    }
    powerOff(){
        console.log("The Machine is off Now")
    }
}
let remote = new Remote("Mac" , 120000 , "Gray")

// jab constructor chalta hai this ki value ek new object Hota hai

// new ka matlb blank object

// class function and object me toda dena  vo hota hai opps

// class Bottle{
//     constructor(){
//       // default value sat krn 
//       this.color = "blue",
//       this.material = "plastic",
//       this.price = 120
//     }
//     fill(){
//         console.log("Fill This bottle");
        
//     }
//     drink(){
//         console.log("drive water in bottle");
        
//     }
// }

// let bottle = new Bottle()


// class esi liye bante hain har bar ek new object banne ke liye



class Sketch{
    constructor(){
        this.character = "doraemon";
        this.color = "blue"
    }
}

Sketch.prototype.speak = function(){}
Sketch.prototype.walk = function(){}

let  sketch = new Sketch()










//! 1 global :- window
// console.log(this);  //! window
// ! 2 function = window 
// function abc(){
//     console.log(this);  //! window
    
// }
// abc()
// !3 es5 function inside object = object value hoti hai
//   const obj ={
//     fn:function(){
//         console.log(this);
        
//     }
//   }
//   obj.fn()// !object
//! 4 es6 function inside object = window
// **arrow function this ki value apne parent se leta hai
// let obj ={
//     fnc:()=>{
//         console.log(this);
        
//     }
// }
// obj.fnc()
//! 5 es5 function inside es5 function inside = window


// let obj = {
//     fnc :function(){
//         function abc(){
//             console.log(this);
            
//         }
//         abc()
//     }
// }
// obj.fnc()  //! Window
//! 6 es6 function inside es5 function inside = Object


// let obj = {
//     fnc: ()=>{
//          function abc (){
//             console.log(this);
            
//          }
//          abc()
//     }
// }

// obj.fnc()




// ! call apply bind 
//  ek function me this  ki value window hoti hai  agar ap chahte ho ki wo value window naa ho par koi 
//  aur object ho tab app use kr sakte ho call apply and bind ka 

// *

//  let obj = {
//     name:"rohini"
// }

// function abcd(){
//     console.log(this)
// }

// abcd.call(obj)  
// abcd.apply(obj , [array])
// let newFnc =  abcd.bind(obj , value)  return new function  jis ko save  karna ho gha ek value me or  ham  ko object ans me de gha 
// newFnc()

// *
// * first value hoti hain this  ki call me and apply me first value this ki hoti hain or second value hoti hai array ki 
//!  call :- function chalata hai and this ki value  set karta hai
// ! Apply :- wahi krta hai jo call karta hai and arguments me pahli value this ki and second value array hoti hai
// ! Bind:-wahi karta hai jo call karta hain and apko naya function deta hai


// class Student {
//     constructor(name, age){
//         this.name = name;
//         this.age = age
//     }

//     displayInfo(){
//         console.log("Name:-" , this.name)
//         console.log("Age:-" ,this.age);
        
//     }
// }

// let student1 = new  Student("Rohan" , 21)
// student1.displayInfo()

// ! Class Expression 
// let Animal = class{
//     constructor(){
//         this.name= "MAX";
//         this.breed = "DOG"
//     }
// }

// let an1 = new Animal()
// ! Hoisting 

// let an2 = new Animal()  //!  Uncaught ReferenceError: Cannot access 'Animal' before initialization
// class Animal{
//     constructor(){
//         this.name = "MAx";
//         this.breed = "DOG"
//     }
// }

// var animal = new  Animal()   // var variable declaration hoist hoti hai, but class expression ki value initialize nahi hoti jab tak assignment execute nahi hota.
// var Animal = class{
//     constructor(){
//         this.name="max";
//         this.breed="Dog"
//     }
// }

// ! Inheritence 
//  *  agar koi class hai jisme kuch kuch likha hai and ap mante ho   ek new  class  usi ka extesion hai to ap wo sare features purani  
//  class se borrow kar sakte ho  and new class me use kar sakte ho apne new feature bhi bana sakte ho 
// class Animal{   // base  class 
//     constructor(){
//         this.hands = 2;
//         this.legs = 2
//     }
//     eat(){}
//     sleep(){}

// }
// class Kekda extends Animal{
//     constructor(){
//         super()
//         this.hands= 8
//         this.legs= 0
//     }
//     susu(){}
// }

// let k1 = new Kekda()
// ! Getter and setter 

class Animal{
    constructor(){
        this._age= 12;
    }

    set age(val) {   // setter ek argument leta hai 
        if(val<0){
            console.log("Not")
            return ;
        }
        this._age = val
    }
    get age(){
        // jo chija chaite usa ko return kar de ghye getter me 
        return this._age;
    }
}
let animal = new Animal()
animal.age= 37