let sonuc;

sonuc = document.getElementsByClassName("item");
sonuc = document.getElementsByClassName("item")[0];
sonuc = document.getElementsByClassName("item")[1];
sonuc = document.getElementsByClassName("item")[2];

// const items = document.getElementsByClassName("item");

const items = document.querySelectorAll("#group2 .item")
// for(let i = 0; i < items.length; i++)
// {
//     console.log(item[i]);
    
// }

for(let item of items)
{
    item.style.color = "red";
    item.style.fontSize = "25px";
    item.style.listStyleType = "none";
    item.innerText = "Eleman";
    
}
// console.log(sonuc);
