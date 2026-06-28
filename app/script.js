const text = "Frontend Developer";
let i = 0;

setInterval(() => {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text[i];
        i++;
    } else {
        document.getElementById("typing").innerHTML = "";
        i = 0;
    }
}, 300);


let farman_image = document.getElementById("image-1")

window.addEventListener("load",()=>{
    let farman_top = farman_image.getBoundingClientRect().top
    let farman_Height =window.innerHeight;

    if (farman_top < farman_Height -100) {
        farman_image.classList.add("show-image-a")
    }
})


const img = document.querySelector(".side-left figure img");

window.addEventListener("scroll", () => {
    const imgTop = img.getBoundingClientRect().top;
    const imgBottom = img.getBoundingClientRect().bottom;
    const screenHeight = window.innerHeight;

    if (imgTop < screenHeight - 150 && imgBottom > 150) {
        img.classList.add("show-image");
    } else {
        img.classList.remove("show-image");
    }
});
const skillSection = document.querySelector(".skill-frontend");
const progressBars = document.querySelectorAll(".progress-bar");

window.addEventListener("scroll", () => {
    let cardTop = skillSection.getBoundingClientRect().top;
    let cardbottom = skillSection.getBoundingClientRect().bottom;
    let screenHeight = window.innerHeight;

    if (cardTop < screenHeight - 100 &&  cardbottom > -100) {
        skillSection.classList.add("show-card");

        progressBars.forEach((bar, i) => {
            bar.style.width = bar.dataset.width;

            if (i === 0) bar.style.backgroundColor = "#e34c26";
            if (i === 1) bar.style.backgroundColor = "#264de4";
            if (i === 2) bar.style.backgroundColor = "#f7df1e";
            if (i === 3) bar.style.backgroundColor = "#38bdf8";
        });
    } else {
        skillSection.classList.remove("show-card");
        progressBars.forEach(bar => bar.style.width = "0");
    }
});

const skillcolor = document.querySelector(".skill-backend");
const progressBar = document.querySelectorAll(".progress-bar1");

window.addEventListener("scroll", () => {
    const sectionTop = skillcolor.getBoundingClientRect().top;
    const sectionbottom = skillSection.getBoundingClientRect().bottom
    const screenHeight = window.innerHeight;


    if (sectionTop < screenHeight - 100 && sectionbottom > -100) {
        skillcolor.classList.add("show-card-a")
        progressBar.forEach((bar, i) => {
            bar.style.width = bar.dataset.width;
            if (i === 0) bar.style.backgroundColor = "#e49784"; 
            if (i === 1) bar.style.backgroundColor = "#585129"; 
            if (i === 2) bar.style.backgroundColor = "#a19d9e"; 
            if (i === 3) bar.style.backgroundColor = "#e51422"; 
        });
    } else {
        skillcolor.classList.remove("show-card-a")
        progressBar.forEach(bar => bar.style.width = "0");
    }
});
const projectCards = document.querySelectorAll(".project-1");

window.addEventListener("scroll", () => {
    projectCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (cardTop < windowHeight - 140) {
            card.classList.add("show-card-b");
        } else {
            card.classList.remove("show-card-b");
        }
    });
});

const form = document.querySelector(".form");

form.addEventListener("submit", function(e) {

    // e.preventDefault();
    alert("Message sent successfully ");
    form.reset();   

});