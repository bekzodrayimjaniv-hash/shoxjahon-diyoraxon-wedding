// Открытие приглашения

function openInvite(){


const envelope =
document.querySelector(".real-envelope");


const sound =
document.getElementById("paperSound");



sound.play();
// запуск свадебной музыки после открытия

setTimeout(()=>{


const music =
document.getElementById("music");


music.volume = 0.35;


music.play();



},2500);


envelope.classList.add("open");



// сильнее лепестки

for(let i=0;i<50;i++){

createPetal();

}



setTimeout(()=>{


document.querySelector(".envelope-screen")
.classList.add("hide");


},2500);



setTimeout(()=>{


document.querySelector(".envelope-screen")
.style.display="none";


},3500);



}




function createParticles(){

for(let i=0;i<80;i++){


let p=document.createElement("span");

p.className="gold";


p.style.left=
Math.random()*100+"%";


p.style.animationDuration=
(Math.random()*3+2)+"s";


document
.getElementById("particles")
.appendChild(p);


}

}


// Таймер до свадьбы

let weddingDate = new Date("August 14, 2026 18:00").getTime();



let timer = setInterval(function(){


    let now = new Date().getTime();


    let distance = weddingDate - now;



    let days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );


    let hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );


    let minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );


    let seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );



    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;



},1000);





// Музыка

function playMusic(){

    let music = document.getElementById("music");

    music.play();

}
// Золотые лепестки

const petals = document.querySelector(".gold-petals");


function createPetal(){

    let petal = document.createElement("div");

    petal.className="petal";


    petal.style.left =
    Math.random()*100+"%";


    petal.style.animationDuration =
    (5 + Math.random()*5)+"s";


    petal.style.width =
    (10+Math.random()*15)+"px";


    petal.style.height =
    petal.style.width;


    petals.appendChild(petal);


    setTimeout(()=>{
        petal.remove();
    },10000);

}


setInterval(createPetal,120);