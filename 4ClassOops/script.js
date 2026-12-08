

//! -Introduction to error handing

// !-Common types or error in javaScript [`Syntax errors` , `runtime Error` , `Logical Error`]
// *? 1 Syntax Error:- Apne code me likhte wait galti kar di 
// leht a = 12 syntax error // ! formate me galti hai
// *?  2 Runtime Error  
//   jab chale gha tab error de gha  (jab ham code ko chalte hai tab error aata hai)

// function abc(){
//     let a = 12
//     console.log(a.name.first)
// }
// abc()   //  runtime Error
// ? Logical Error  :- apke code ko karna kuchh chahiye tha but vo code kar kuch or rha hai

// function add(a, b) {
//     return a-b 
// }
// console.log(add(1,2));  // logical Error
// ! Understanding the Error object -["message" ,"name" , "stack"]
//   try {
//     let a = 12
//     console.log(a.name.first);
    
//   } catch (error) {
//     // console.log(error.message);
//     // console.log(error.name);
//     console.log(error.stack);
    
    
    
//   } 

//! -Understanding exceptions using `try-catch` , `try-catch-finally`
// finally try ke time pe bhi chale gha or catch ke time pe bhi chale gha 
//!  how to throw errors in javaScript
// throw new Error()
// new Error()
//  console.error()
// console.log(new Error( Error write))
// try {
//     let a = 12;
//     console.log(a.name.age)
// } catch (error) {
//      throw new Error("Somethings went wrong from our side , please wait for some time")
// }
//! Error handing in Asynchronous Code


// ! Scenario 1 :- Weather DashBoard with Error Handing

// Build Small weather dashboard that fetches  current weather  data from any public weather api (such as OpenWeatherMap)
// You must make the api request synchronously using fetch async/await
// If the Api request fails (for Example , due to an invalid city name). you must handle the error using try-catch
// Additionally , create and throw custom based on weather conditions
// for Example:-
// if the temperatures is extremely high or extremely low , throw a custom error and handel it property in your code

 
// let Url = `https://api.openweathermap.org/data/2.5/onecall?lat={lat}&lon={lon}&exclude={part}&appid=e1c7a6670a4e7ae2b5cdb8c9c3ed47a8`
// console.log(Url);


// let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`


//  async function getWeather(city){
//    try {
//      let apiKey = `e1c7a6670a4e7ae2b5cdb8c9c3ed47a8`;
//    let raw = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&unit=metric`) 
//     // .then((raw)=> raw.json())
//     // .then((result) =>{
//     //     console.log(result);
        
//     // })
//     console.log(raw)
//     if(!raw.ok){
//         throw new Error("City Not Found  try someThing Else");
        
//     }

//     let realData = await raw.json()
//     if(realData.main.temp <0){
//         console.warn(`Too Cold out There..... ${realData.main.temp} ℃`)
//     }
//     else if(realData.main.temp > 0){
//         console.warn(`Too Hot Out there ...... ${realData.main.temp} ℃`);
        
//     }
//     console.log(realData);
//    } catch (error) {
//     console.log(error.message)
//    }
    
// }
// getWeather("Leh")

// ! Scenario 2  bulk Email sending Simulation with parallel  Promises and Error Handing

// Think of a scenario  where you must simulate sending bulk emails to 5 users
// Treat each Email-sending operations as  a Promise (you may simulate it using seTimeOut)
// ALl Email must be sent  in parallel using  Promise.ALl
// If any Email fails (for Example , due to a random failure conditions) you must catch the error and clearly show which specific Email failed
// In Additions use a finally block to display a message indicating that the "EMail Process is complete"



const emails = [
  "rohini@gmail.com",
  "rahul@gmail.com",
  "priya@gmail.com"
];


function sendEmail(email){
    return  new Promise((resolve , reject) =>{
        let time = Math.floor(Math.random()*5)

        setTimeout(() => {
            let probability = Math.floor(Math.random()*10);
            if(probability <=5) resolve("Email SuccessFully Sent")
            else   reject("Email Not sent....")
        }, time*1000);
    }) 
}

// getEmail("Rohini@gmail.com")
// .then(function(data){
//     console.log(data)
// })
// .catch(function(err){
//     console.log(err)
// })


 async function sendEmails(userList){
    let allResponse = userList.map(function(email){
        return  sendEmail(email)
        .then(function(data){
           return  data
        })
        .catch(function(err){
           return  err
        })
    })
    // console.log(allResponse)

    let ans = await Promise.all(allResponse)
    console.log(ans);

    ans.forEach(function(status , index){
        console.log(`${status}`)
    })
    
}
sendEmails(emails)