// ! Introduction to asynchrony in javaScript
//! Introduction to `Callback` and problem in callbacks 
//  CallBack:- callback is a function  jo turant nahi chalega  jab apka koi ham complete ho jaye gha
// Callback vo function hota hai jis ko function ke andar bhi call karte hain (Function me Pass karte hai) 

// function abcd(fn){
//   fn();
// }
// abcd(function(){
//     console.log("Hyee")
// })

// function abcd(fn1){
//   fn1(function(fn3){
//     console.log("fn2")
//     fn3()
//   });
// }
// abcd(function(fn2){
//     console.log("fn1")
//    fn2(function(){
//     console.log("fn3")
//    })
// })
// AmitseDetailsLaao("address" , callbackFunction)
// SearchTheShop("details" , cd)
// SamaanLelo("SamanList" , callbackFunction)
// gharAaajao(address , callbackFunction)



// function AmitseDetailsLaao(address , cd){
//     console.log("Address Fetching....")
//     cd(12)
// }
// AmitseDetailsLaao("indrapuri h-23 Block" , function(details){
//     console.log(details)
// })

//!  Understanding ` Promise-pending  resolve  rejected
//!  how to prevent callback hell using `aysnc` and await
//! setinterval $ setTimeOut in javaScript


// !Exercise 1 (Very -easy - waring up)
//  ek function banao afterDelay
// Requirements:
// ye function 2 cheezein lega
// (Time)MilliSeconds
// CallBack Function
// Give time ke baad callback function call kare ghye
// callback ke andar "CallBack executed" print hona chahiye
// Use Case socho:
// " 2 second  baad ek kaam  karna hai"
// Goal: Samjhna ki callback delay ke baad kaise execute hota hai
// ye seTimeOut + callback connection hai 


// function AfterDelay(time , cd){
//      setTimeout(function(){
//        cd({id:"Rohini123" , id1:"Rohini098"})
//      },time)
   
// }
// AfterDelay(3000 , function(details){
//     console.log(details)
//     console.log("CAllBack  Executed")
// })


// ! Exercise 2 (INTERMEDIATE :-     Data Flow)
// Ek function banao getUser
// Requirements:-
// UserName  Lega
// 1 Second ke baad callback ko ek object de:
// id
// username
// Then:
//  callback ke andar ek aur function call karo getuserPosts
//  GetUserPosts
// UserId Lega
// 1 Second ke baad callback ko posts ke array de
// Final Output:
// User ke UserName Print ho
//  Fir Uske UserName Print ho
//  Goal:
// Samajhna ki ek async ke result nest async ko kaise milta hai


//  function getUser(username , cd){
//     console.log("getUser Function is run ")
//    setTimeout(function(){
//      cd({id:123 , username:"Rohini"})
//    }, 1000)
//  }

//  function getUserPosts(id , cd){
//     console.log("GetUserPost Function is Run")
//    setTimeout(function(){
//     cd(["Hello" , "This is My pOst" , "fack You"])
//    } ,1000)
//  }

// getUser("Username" , function(data){
//   getUserPosts(data.id , function(allPosts){
//     console.log(data.username , allPosts)
//   })
// })





//  ! Exercise 3 (INTERMEDIATE :- CallBack  Dependency , thoda painful)
// Teen Function banao
// LoginUser
// 1 Second baad callback ko user objects de
// fetchPermissions
// UserId Lega
// 1 second baad callback ko permissions array de
// loadDashboard
// permissions lege
// 1 second baad callback ko "DashBoard loaded" bole
// flow: 
// Phle  loginUser
// uske andar fetchPermissions 
// uske andar loadDashBoard
// final output console ma print ho
// Goal: Callbacks nesting ko feel karna
// yehi structure baad me callback hell banta hai

// function loginUser(username  ,cd){
//     console.log("Login user....")
//    setTimeout(() => {
//       cd({username:"jon" , id:1223})
//    }, 1000);
// }

// function fetchPermissions(id , cd){
//     console.log("Fetching data .....");
    
//     setTimeout(() => {
//         cd(["Read" , "Write" , "Deleted"])
//     }, 2000);

// }

// function loadDashBoard(permissions ,cd){
//     console.log("loading dashBoard .......")
//   setTimeout(() => {
//     cd()
//   }, 3000);
// }

// loginUser("username" , function(username){
//     fetchPermissions(username.id , function(permissions){
//         loadDashBoard(permissions , function(){
//             console.log("✅DashBoard Loaded!")
//         })
//     })
//     // console.log(data)
// })



//!  Understanding ` Promise-pending  resolve  rejected
// Promise = ek kam ja ke   karo
// Pending state
// ho jaayegha :- Resolved
//  Nhi ho gha :- Reject


// new Promise((Resolve , Reject)=>{
//     // Login to go to meta and get data
//     // If Data aaya :- Resolved
//     // else Rejected
// })

// const prm =  new Promise((resolve , reject)=>{
//     setTimeout(() => {
//         // resolve();
//         reject("Hello")
//     }, 5000);
// })
// prm.then(function(){
//     console.log("✅RESOLVED");
    
// })
// prm.catch(function(){
//     console.log("❌REJECTED");
    
// })

fetch(`https://randomuser.me/api/`)    // readableSteam
// fetch se kisi bhi url pe ja skate hai
// fetch ka data readable nhi hota hai
// use json bana ke readable karte hai
// iske bada jo data milta hai readable hota hai
// jab ham return karte hai to ek new Promise niklt hai
// fetch me vp then ka use karna hai hota hai 1 datako json me convert  karna or second me data ko accept karna
//  .then(function(notReadableData){
//     return  notReadableData.json()  // data ko convert kar rhe hai json me
// })

// .then(function(realData){
//     console.log(realData.results[0].name.first)  // or esa me accept kar rhe data ko

// })
// .catch(function(err){
//     console.log("Rejected This url" , err)
// })
//!  how to prevent callback hell using `aysnc` and `await`

// async await work in promise
// agar promise bana hai to async await chale gha
// async await me promise return hota hai
// agar promise return hota hai tab hi async await  chale gha
// async await bs promise ke frond me lghta hai
// jaha pe ,then and .catch  se bachna hai to haam wha pe async await ka use karte hai
// await ko function ke andar likhna jaruri hai
//  Jaha bhi awite lgha ghya wha pr function bnaa jaruri hai
//  const prm = async function abcd(){
//     let raw =  await fetch(`https://randomuser.me/api/`)
//     let data = await raw.json()
//     console.log(data)
// }

function getNum(){
    return  new Promise((resolve , reject) =>{
    setTimeout(() => {
        let num = Math.floor(Math.random()*10);
        console.log(num);
        
        if(num < 5){
            resolve(true);
        }else {
            reject(false)
        }
    }, 3000);
})
}

  async function abcd(){
    let v = await getNum()
    console.log(v)
}

abcd()
//! setinterval $ setTimeOut in javaScript
// setTimeOut bs ek bar chalt hai 
// setInterval bar -bar chalt hai



// callback Conversion in Promise
// Promise.all
// situation  jab promise dusare pe depend hai or second wala third pe depend hai to (Promises chaining)