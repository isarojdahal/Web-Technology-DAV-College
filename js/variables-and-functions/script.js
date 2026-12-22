
// if done from let, it works on  function only.
// not on outside the function.
// function doSomething(){
//      let a = 10;
//     console.log("initial value of a : "+a)
// }

// doSomething()
// console.log("value of a outside function"+a)


for(var i=0;i<=5;i++){
    console.log("i value : "+i)
}

// using let in the for loop gives us error
// using var in the for loop gives us output
console.log("outside the loop: "+i)