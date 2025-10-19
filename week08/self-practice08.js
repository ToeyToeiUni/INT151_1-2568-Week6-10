// // self-practice08.js

// ข้อ 1: ลบเมนู “Tuna Sandwich”
const removeTuna = document. getElementById('appetizer')
Array.from(removeTuna.children).forEach((li) => {
  if(li.textContent.trim() === "Tuna Sandwich") {
    removeTuna.removeChild(li)
  }
})

//ข้อ 2: เพิ่มเมนูใหม่ “Pumpkin Soup” หลัง “Cabbage Soup”
const allSoup = document.getElementById("soup")
const liPum = document.createElement("li")
liPum.textContent = "Pumpkin Soup"
liPum.setAttribute("class", "vegan")
const cab = document.querySelector(".Cab")
cab.insertAdjacentElement("afterend", liPum)

// ข้อ 3: แก้ “Beef Soup” ให้เป็น “Pork Soup”
const meat = document.querySelectorAll(".meat")
Array.from(allSoup.children).forEach((b) => {
  if(b.textContent.includes("Beef Soup")) {
    b.textContent = "Pork Soup"
  }
})

// ข้อ 4: นับจำนวนเมนูที่เป็น vegan
const vegans = document.querySelectorAll("#soup .vegan") //document.getElementsByClassName
console.log(vegans.length);

// ข้อ 5: เปลี่ยนสีทุก <li> ที่มีคำว่า "Soup" ให้เป็นสีเขียว
// allSoup.style.color = "green";
const Soups = document.getElementById("soup").children
Array.from(Soups).forEach((li) => {
  const content = li.textContent.trim().toLowerCase()
  if(content.includes("soup")) {
    li.style.color = "green"
  }
})