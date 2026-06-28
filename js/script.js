// CONTACT FORM VALIDATION

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name===""||email===""||message===""){

alert("Please fill in all fields.");

return;

}

alert("Thank you for contacting AMHEO!");

form.reset();

});

}



// DARK MODE

const darkBtn=document.getElementById("darkMode");

if(darkBtn){

darkBtn.onclick=function(){

document.body.classList.toggle("dark-mode");

};

}



// BACK TO TOP

const topBtn=document.getElementById("topBtn");

if(topBtn){

window.onscroll=function(){

if(document.documentElement.scrollTop>250){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

}
