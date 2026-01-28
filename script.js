var btn1 = document.querySelector("#red");
var btn2 = document.querySelector("#blue");
var btn3 = document.querySelector("#Green");
var btn4 = document.querySelector("#random");
var span = document.querySelector("span");
var count = 1;
btn1.addEventListener('click', function(){
       span.innerHTML = count++
    box1.style.backgroundColor = "red";
 
    
})
btn2.addEventListener('click', function(){
    box1.style.backgroundColor = "blue";
     span.innerHTML = count++
    
})
btn3.addEventListener('click', function(){
    box1.style.backgroundColor = "green";
     span.innerHTML = count++
    
})
btn4.addEventListener('click', function(){
    var arr = ["pink","green","yellow","gray","orange"]
     var randomNumber = Math.floor(Math.random() * arr.length) 
     
    box1.style.backgroundColor =arr[ randomNumber];
    console.log("hi")
     span.innerHTML = count++
    
})



