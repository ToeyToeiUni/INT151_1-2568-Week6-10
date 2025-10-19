// self-practice07.js

const ul = document.getElementById("fruits")
const allItems = ul.children
Array.from(allItems).forEach((item) => {
  console.log(item.textContent)
})

// --------------------------------------------

const div = document.getElementById("info")
const p = document.createElement("p")
p.textContent = "Hello DOM"
p.setAttribute("style", "color:blue")
div.appendChild(p)

// --------------------------------------------

if(document.body.nodeType === Node.ELEMENT_NODE) {
    console.log("Body is element")
}

// --------------------------------------------

const drink = document.getElementById('drink');
const allDrinks = drink.children
const tea = allDrinks[1]
console.log(tea.textContent);
console.log(tea.previousElementSibling.textContent);
console.log(tea.nextElementSibling.textContent);
console.log(tea.parentElement);
