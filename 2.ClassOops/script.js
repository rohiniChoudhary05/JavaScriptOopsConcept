// ! SECTION :-1 Object and Oops Thinking(Foundation)

//* 1 Create a user object that stores name and email and has a login method which print "User Logged in"

// let user = {
//     name:"Rohini",
//     email:"rohini@gmail.com",
//     login: () =>{
//         console.log("User Logged in");
        
//     }
// }

// console.log(user);


// let user = new User()

//  *2 Imagine you now have 5 users.
// first , think how you would manage them without using a class
//  then convert the same logic using a class and observe  how the code become cleaner . Write code for both approaches.

// class User{
//     constructor(name , age) {
//         this.name = name;
//         this.age=age
//     }
//     walk(){
//         console.log("User is Walk");  
//     }
// }

// let user1 = new User("rohini" , 21)
// let user2 = new User("mohini" , 21)
// let user3 = new User("hohini" , 21)
// let user4 = new User("rohan" , 21)


// *3 Create a Product object that store name and price and has a method which returns the final price after discount


// const Product = {
//     name:"chips",
//     price:3300,
//     discountPrice: function(){
//         return this.price - 200
//     }
// }

// console.log(Product);


// **The Goal of this section is to understand why keeping data and behavior together makes code easier to mange

// ! Section 2 Classes and Object

// Create a Car class with the following
// Brand
// Speed
// a drive method that prints  the car brand and speed

// class Car{
//     constructor(brand , speed){
//         this.brand = brand;
//         this.speed = speed
//     }
//     drive(){
//         return this.brand + " - " + this.speed ;
        
        
//     }
// }

// let car = new Car("toyota" , 180)


// * Create two different car objects from the same class and verity that their data is different

// class Car{
//     constructor(brand , speed){
//         this.brand = brand;
//         this.speed = speed
//     }
//     drive(){
//         return this.brand + " - " + this.speed ;
        
        
//     }
// }

// let car = new Car("toyota" , 180)
// let car2 = new Car("maruti" , 170)

// * Answer this in your own words;
//  If Classes did not exist , how would you write this logic and what problem might occur when the project become large?
// Answer is Object

// ! Section 3 Constructor ans this keyword

// * Create a student class whose constructor accepts name and roll number 
//  Add a method introduce that print both value

// class Student{
//     constructor(name , rollNum){
//         this.name = name;
//         this.rollNum=rollNum
//     }
//     introduce(){   // student.introduce
//         return this.name + " - " + this.rollNum
//     }
// }

// let student = new Student("rama" , 54)

// * Inside the constructor , set value using this.
// * Then try removing this and notice that error occurs and why

// class Student{
//     constructor(name , rollNum){  // !Empty object
//         name = name;
//         rollNum=rollNum
//     }
//     introduce(){   // student.introduce
//         return this.name + " - " + this.rollNum
//     }
// }

// let student = new Student("rama" , 54)



// * Create an object with two methods;
// One Method using a normal function 
// One Method using an arrow function
// inside both , print this and observe the different
// const obj = {
//     normalFnc : function(){
//         console.log(this);
        
//     },
//     arrowFunction: ()=>{
//         console.log(this);
        
//     }
// }
 
// obj.normalFnc()  // object  // normal function me this ki value pura object hota hai
// obj.arrowFunction()  // Window 


// ! 4 Section Constructor and functions and Prototype

// 1 Create a user constructor function (do not use class syntax)
//  Add a login method is two ways
// 1 first , inside the constructor 
// , Then move the method to the prototype

// ! Bina class ke bhi constructor function banta hai 
//! es6 se pahle constructor function aisa banta tha
 

// function User(){
//     this.name="cat"
// }

// User.prototype.logged = function(){
//   console.log("Logged in");
  
// }
// let user = new User()
// 2 Create two user objects and compare their login methods using equality 
//  explain way the result is true and false

// function User(name){
//     this.name=name
// }

// User.prototype.logged = function(){
//   console.log("Logged in");
  
// }
// let user1 = new User("harsh")
// let user2 = new User("Aman")
// console.log(user1.logged === user2.logged)// true

// function User(name){
//   this.name = name,
//   this.loggedin = function(){
//     console.log("Logged FUnction");
    
//   }
// }

// let user1 = new User("rohan")
// let user2 =new User("Aman")
// console.log(user1.loggedin === user2.loggedin)   // false  search why false
//  the purpose here is to understand how prototypes help share behavior efficiently


// ! Section 5  CALL , APPLY AND BIND
//* 1 Create a function that print this.name
//   function abc(){
//     console.log(this.name);
    
//   }
//   let obj = {
//     name:"harsh"
//   }
//  abc()// blank mile gha 
//   abc.call(obj)
//* 2 Create a function that contains a name property
  
// use call to run the function using the Object
// use apply to run the function using the object
// use bind to create a new function and then call it

// barrow a method from one project and run it  for another objects using call

