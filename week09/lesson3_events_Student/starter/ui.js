// Lesson 3 - Events Starter

import { addQuote, deleteQuote, updateQuote, getAllQuotes } from "./quote.js";

// Select DOM elements
const quoteList = document.getElementById("quote-list");
const form = document.getElementById("quoteForm");
const contentInput = document.getElementById("content");
const authorInput = document.getElementById("author");
const idInput = document.getElementById("quoteId");
const randomBtn = document.getElementById("randomBtn");
const randomDisplay = document.getElementById("randomQuoteDisplay");

function createQuoteElement(quote) {
  // a quote element example
  //<section id="quote-list">
  //  <div data-id="1">
  //    <p>Confidence comes from discipline and training</p>
  //    <p>Robert</p>
  //    <button class="edit-btn" data-id="1">
  //      Edit
  //    </button>
  //    <button class="delete-btn" data-id="1">
  //      Delete
  //    </button>
  //  </div>
  // </section>
  const div = document.createElement("div");
  div.setAttribute("data-id", quote.id);

  const contentP = document.createElement("p");
  contentP.textContent = quote.content;

  const authorP = document.createElement("p");
  authorP.textContent = quote.author;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.dataset.id = quote.id;
  editBtn.addEventListener("click", () => {
    idInput.value = quote.id;
    contentInput.value = quote.content; 
    authorInput.value = quote.author;
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.dataset.id = quote.id;
  deleteBtn.addEventListener("click", () => {
    deleteQuote(quote.id) 
    deleteQuoteFromDOM(quote.id)
  });

  div.append(contentP, authorP, editBtn, deleteBtn)
  return div;
}

// Add, edit, delete quote functions

function addQuoteToDOM(quote) {
  const element = createQuoteElement(quote);
  quoteList.appendChild(element)
}
function updateQuoteInDOM(quote) {
  const quoteDiv = quoteList.querySelector(`[data-id=${quote.id}]`)
  if (quoteDiv) {
    const [contentP, authorP] = quoteDiv.querySelectorAll("p");
    contentP.textContent = quote.content;
    authorP.textContent = quote.author;
  }
}
function deleteQuoteFromDOM(id) {
  const quoteDiv = quoteList.querySelector(`[data-id='${id}']`)
  if (quoteDiv) {
    quoteDiv.remove();
  }
}
function renderQuotes() {
  quoteList.innerHTML = "";
  const quotes = getAllQuotes();
  quotes.forEach((quote) => addQuoteToDOM(quote));
}
function showRandomQuote() {
  const quotes = getAllQuotes();
  if (quotes.length === 0) {
    randomDisplay.textContent = "-- No quotes to show --";
    return;
  }
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  randomDisplay.textContent = `"${randomQuote.content}" — ${randomQuote.author}`;
}
// Event listeners for form submission, edit, and delete clicks
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const content = contentInput.value.trim();
  const author = authorInput.value.trim();
  const id = idInput.value;

  if (content && author) {
    if (id) {
      const updated = updateQuote(Number(id), content, author);
      updateQuoteInDOM(updated);
    } else {
      const newQuote = addQuote(content, author);
      addQuoteToDOM(newQuote);
    }
    form.reset();
    idInput.value = "";
  }
});
randomBtn.addEventListener("click", showRandomQuote);
renderQuotes();