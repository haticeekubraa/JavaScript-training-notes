function createElement(text) 
{
    const li = document.createElement("li");
    li.className = "item";
    li.innerText = text;

    const ch = document.createElement("input");
    ch.type = "checkbox"; 

    li.appendChild(ch);
    
    const ul = document.getElementById("myList");

    ul.appendChild(li);
}

createElement("item 4");
createElement("item 5");
createElement("item 6");
createElement("item 7");