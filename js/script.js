// ============================
// Typing Animation
// ============================

const text = "Java Full Stack Developer";
const typing = document.getElementById("typing");

let index = 0;

function typeEffect() {

    if (typing && index < text.length) {

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect,100);

    }

}

window.onload = typeEffect;


// ============================
// Smooth Scroll
// ============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// ============================
// Active Navbar
// ============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-120;

        const height=section.clientHeight;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});


// ============================
// Scroll To Top Button
// ============================

const btn=document.createElement("button");

btn.innerHTML="↑";

btn.id="topBtn";

document.body.appendChild(btn);

btn.style.position="fixed";

btn.style.bottom="20px";

btn.style.right="20px";

btn.style.width="45px";

btn.style.height="45px";

btn.style.border="none";

btn.style.borderRadius="50%";

btn.style.background="#0d6efd";

btn.style.color="#fff";

btn.style.fontSize="20px";

btn.style.cursor="pointer";

btn.style.display="none";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        btn.style.display="block";

    }else{

        btn.style.display="none";

    }

});

btn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

function toggleMenu(){

    document.getElementById("navLinks").classList.toggle("active");

}