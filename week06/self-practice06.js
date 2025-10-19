// self-practice06.js

// 1. Create an empty array to hold the quotes
const quotes = []

/*
  2. Function: addQuote
  - Accepts a quote object with id, content, and author
  - Adds it to the quotes array
*/
function addQuote(quote) {
  quotes.push(quote)
}

/*
  3. Function: deleteQuote
  - Accepts an id
  - Removes the quote with that id from the array
*/
function deleteQuote(id) {
  const index = quotes.findIndex(q => q.id === id);
  if(index !== -1) {
    quotes.splice(index, 1)
  }
}

/*
  4. Function: updateQuote
  - Accepts an id and an object with new content and/or author
  - Updates the quote with the given id
*/
function updateQuote(id, updatedQuote) {
  const quote = quotes.find(q => q.id === id);
  if(quote) {
    if(updatedQuote.content !== undefined) {
      quote.content = updatedQuote.content
    }
    if(updatedQuote.author !== undefined) {
      quote.author = updatedQuote.author
    }
  }
}

/*
  5. Function: getAllQuotes
  - Returns all quotes in the array
*/
function getAllQuotes() {
  return quotes;
}

// 6. Test your functions below
// Add 3 quotes
addQuote({ id: 1, content: 'Stay hungry, stay foolish.', author: 'Steve Jobs' })
addQuote({ id: 2, content: 'Do or do not. There is no try.', author: 'Yoda' })
addQuote({
  id: 3,
  content: 'Simplicity is the ultimate sophistication.',
  author: 'Leonardo da Vinci'
})
// Delete 1 quote
deleteQuote(2)
// Update 1 quote
updateQuote(1, { content: 'Stay hungry. Stay foolish.', author: 'Jobs' })
// Print all quotes
console.log(getAllQuotes())

// ---------------------------------------------------------

let sum = 2;

function getScore(x) {
  let y = 10 //local variable
  //global function
  let mid = 40
  let final = 30
  function doSomething() {
    return (`dosomething: ${y + sum + x + mid + final}`)
    //83
    // y (local in getScore), sum (global), x (parameter), mid (local), final (local)
  }
  return doSomething()
}
const score = getScore(1)
console.log(score)

// ---------------------------------------------------------

function multiplier(a) {
  return function innerFunction(b) {
    return a * b;
  }
}
const double = multiplier(2)
console.log(double(5)) // 10

const triple = multiplier(3)
console.log(triple(5)) // 15

// ---------------------------------------------------------

function createCounter(start) {
  let count = start
  function countPlus() {
    return ++count
  }
  return countPlus
}
  
const counter = createCounter(10)
console.log(counter()) // 11
console.log(counter()) // 12
console.log(counter()) // 13

// ---------------------------------------------------------

const applyOperation = (num, operation) => operation(num)
const square = x => x * x
const negate = x => -x

console.log(applyOperation(5, square)) // 25
console.log(applyOperation(5, negate)) // -5

// ---------------------------------------------------------

function createSecret(secret) {
  function getSecret() {
    return secret
  }
  function setSecret(newSecret) {
    secret = newSecret
  }
  return {
    getSecret,
    setSecret
  }
}

const mySecret = createSecret("I love JS")
console.log(mySecret.getSecret()) // "I love JS"
mySecret.setSecret("I love Closure")
console.log(mySecret.getSecret()) // "I love Closure"

// ---------------------------------------------------------

function createLogger(prefix) {
  return function(message) {
    console.log(prefix, message)
  }
}

const errorLogger = createLogger("[ERROR]")
const infoLogger = createLogger("[INFO]")

errorLogger("File not found") 
// [ERROR] File not found

infoLogger("Server started")
// [INFO] Server started

