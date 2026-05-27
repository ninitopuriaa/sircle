

const circles = document.querySelectorAll(".circle");
const indicator = document.querySelector(".indicator");

const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

let current = 1;

next.addEventListener("click", () => {
    current++;

    if(current > circles.length){
        current = circles.length;
    }

    update();
});

prev.addEventListener("click", () => {
    current--;

    if(current < 1){
        current = 1;
    }

    update();
});

function update(){

    circles.forEach((circle, index) => {
        if(index < current){
            circle.classList.add("active");
        }else{
            circle.classList.remove("active");
        }
    });

    const width = ((current - 1) / (circles.length - 1)) * 100;

    indicator.style.width = `${width}%`;

    prev.disabled = current === 1;
    next.disabled = current === circles.length;
}





