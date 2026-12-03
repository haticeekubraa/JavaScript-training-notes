
function replaceItem1()
{
    const itemOne = document.querySelector("li:nth-child(1)");

    const li = document.createElement("li");
    li.textContent = "Updated Item";

    itemOne.replaceWith(li);
}
// replaceItem1();

function replaceItem2()
{
    let itemTwo = document.querySelector("li:nth-child(2)");

    itemTwo.textContent = "Updated Item";
}

// replaceItem2();

function replaceAll()
{
    const li = document.querySelectorAll("li");

    for(let item = 0; item < li.length; item++)
    {
        if(item == 0)
        {
            li[item].innerHTML = "First Item Updated";
        }
        else if(item == 1)
        {
            li[item].innerHTML = "Second Item Updated";
        }
        else
        {
            li[item].innerHTML = "Third Item Updated";
        }
    }
}

replaceAll();