
// document.querySelector("button").addEventListener("click", );

// function handleClick(){
// alert("I am clicked");
// }

// document.querySelector("button").addEventListener("click", function (){
// alert("I am clicked");
// }
//  );

// var length = document.querySelectorAll(".drum").length ;
// var i = 0;
// while(i < length){
// document.querySelectorAll(".drum")[i].addEventListener("click", function (){
// alert("I am clicked");
// }
//  );
//  i++;
// }


// var houseKeeper = {
//  age : 25,
//  name: "milky",
//  languages: ["English","TELUGU","Urdu"],
//  cookingstyle: "Indian"
// }

// alert(houseKeeper.languages);
// console.log(houseKeeper.name);


// var houseKeeper1 = {
//  age : 25,
//  name: "milky",
//  languages: ["English","TELUGU","Urdu"],
//  cookingstyle: "Indian"
// }

// alert(houseKeeper1.languages);
// console.log(houseKeeper1.name);


// function Housekeeper(age,name, languages,cookingstyle){
//     this.age = age;
//     this.name = name;
//     this.languages = languages;
//     this.cookingstyle = cookingstyle;
// }

// var houseKeeper2 = new Housekeeper(25, "Fare", ["english", "Telugu", "Hindi"], "Indian")

// alert(houseKeeper2.name)
//     console.log(houseKeeper2.name);


var length = document.querySelectorAll(".drum").length ;
for(i = 0; i < length; i++){
document.querySelectorAll(".drum")[i].addEventListener("click", function (){

   var innerHtml = this.innerHTML
playSound(innerHtml);
 buttonAnimate(innerHtml);
});
};

document.addEventListener("keydown", function(event){
playSound(event.key);
   buttonAnimate(event.key);
});

function playSound(key){
  switch (key){
case "w" :
var tom1 = new Audio("sounds/tom-1.mp3");
tom1.play();
break ;
case "a" :
var tom2 = new Audio("sounds/tom-2.mp3");
tom2.play();
break ;
case "s" :
var tom3 = new Audio("sounds/tom-3.mp3");
tom3.play();
break ;
case "d" :
var tom4 = new Audio("sounds/tom-4.mp3");
tom4.play();
break ;
case "j" :
var snare = new Audio("sounds/snare.mp3");
snare.play();
break ;
case "k" :
var crash = new Audio("sounds/crash.mp3");
crash.play();
break ;
case "l" :
var kick = new Audio("sounds/kick-bass.mp3");
kick.play();
break ;
default :
console.log(key)
}

};

function buttonAnimate(buttonkey){
    document.querySelector("."+ buttonkey).classList.add("pressed");
    setTimeout(function(){
    document.querySelector("."+ buttonkey).classList.remove("pressed");} , 100);};

