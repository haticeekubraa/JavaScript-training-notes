
const button = document.querySelector("button");
const h1 = document.querySelector("h1");
const ul = document.querySelectorAll(".items li");


function clicked()
{
    // h1.classList.add("red");
    // h1.classList.remove("f20")
    // h1.classList.toggle("red");
    h1.classList.replace("f20","f22");

    for(let i = 0; i < ul.length; i++)
    {
        ul[i].style.color = "purple";
        ul[i].style.listStyle = "none";
        ul[i].style.backgroundColor = "yellow";
        ul[i].style.padding = "5px";
        ul[i].style.fontSize = "15px";
    }
}

button.addEventListener("click", clicked);