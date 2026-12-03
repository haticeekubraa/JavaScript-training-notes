
function clearTitle()
{
    const h1 = document.querySelector("h1");

    h1.remove();
}
// clearTitle();

function firstRemove()
{
    const ul = document.querySelector("ul");

    const firstItem = document.querySelector("li:first-child");

    ul.removeChild(firstItem);
}
// firstRemove();

function dynamicRemove(number)
{
    const ul = document.querySelector("ul");
    const item = document.querySelector(`li:nth-child(${number})`);

    ul.removeChild(item);
}
// dynamicRemove(3);

function removeAll()
{
    const ul = document.querySelector("ul");
    while(ul.firstChild)
    {
        ul.firstChild.remove();
    }
}
removeAll();