window.onload=function(){

alert("Welcome to My Portfolio Website");

}

const heading=document.querySelector(".hero h1");

heading.style.color="#0077ff";

const button=document.querySelector(".btn");

button.addEventListener("click",function(){

alert("Thank you for visiting my portfolio!");

});

const topButton=document.getElementById("topBtn");

window.onscroll=function(){

if(document.body.scrollTop>200||document.documentElement.scrollTop>200){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

}

topButton.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}