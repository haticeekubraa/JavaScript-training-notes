const input = document.querySelector("input");
const button = document.querySelector("button");
const div = document.getElementById("buttons");

function mesajGoster()
{
    console.log(input.value);
    input.value = " ";
}

for(let i = 1; i <= 5; i++) {
    let button = document.createElement("button");
    button.id = "btn" + i;
    button.innerText = "button " + i;
    button.addEventListener("click", mesajGoster);

    div.appendChild(button);
}

document.getElementById("btn4").removeEventListener("click", mesajGoster)

button.addEventListener("click", mesajGoster);