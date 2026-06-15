// Typing Animation

const text = [
    "Leader",
    "Communicator",
    "Pencak Silat Athlete",
    "Hard Worker"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function typing(){

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing")
    .textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;

        setTimeout(typing,1500);
    }else{
        setTimeout(typing,120);
    }

})();


// Floating Particles

const particles = document.getElementById("particles");

for(let i=0;i<50;i++){

    const dot = document.createElement("div");

    dot.style.position="absolute";
    dot.style.width="4px";
    dot.style.height="4px";
    dot.style.borderRadius="50%";
    dot.style.background="white";

    dot.style.left=Math.random()*100+"%";
    dot.style.top=Math.random()*100+"%";

    dot.style.opacity=Math.random();

    dot.style.animation=
    `move ${5 + Math.random()*10}s linear infinite`;

    particles.appendChild(dot);
}

const style=document.createElement("style");

style.innerHTML=`
@keyframes move{
0%{
transform:translateY(0px);
}
100%{
transform:translateY(-100vh);
}
}
`;

document.head.appendChild(style);


// Scroll Reveal

const reveals =
document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

reveals.forEach(sec=>{

const top = sec.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

sec.style.opacity="1";
sec.style.transform="translateY(0)";
}

});
});

reveals.forEach(sec=>{

sec.style.opacity="0";
sec.style.transform="translateY(50px)";
sec.style.transition="1s";

});