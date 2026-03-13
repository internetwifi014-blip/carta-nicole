function petalos(){

for(let i=0;i<25;i++){

let p=document.createElement("div");

p.className="petalo";

p.style.left=Math.random()*100+"vw";

p.style.animationDuration=(5+Math.random()*5)+"s";

document.body.appendChild(p);

}

}

function estrellas(){

for(let i=0;i<80;i++){

let e=document.createElement("div");

e.className="estrella";

e.style.left=Math.random()*100+"vw";
e.style.top=Math.random()*100+"vh";

document.body.appendChild(e);

}

}

window.onload=function(){

petalos();
estrellas();

}