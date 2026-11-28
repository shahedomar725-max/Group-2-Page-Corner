// ===== Person 1: The book cards =====
// File: js/books.js  |  Page: books.html

// R1: array of objects (price is a NUMBER, not a string)
const books = [
  { name: "The Old Garden",       price: 6,   category: "novel" },
  { name: "Summer in Jerash",     price: 7.5, category: "novel" },
  { name: "Space for Everyone",   price: 9,   category: "science" },
  { name: "How Plants Grow",      price: 5.5, category: "science" },
  { name: "The Brave Little Cat", price: 3,   category: "kids" },
  { name: "Colors and Numbers",   price: 2.5, category: "kids" }
];

console.log(books);

// The empty div in books.html
const booksDiv = document.getElementById("books");

// R2 + R3: make one card for each book and show it on the page
for (const book of books) {
  // The card: <div class="card science">
  const card = document.createElement("div");
  card.classList.add("card", book.category);

  // The name: <h3>
  const title = document.createElement("h3");
  title.textContent = book.name;

  // The price with 2 decimals: <p class="price">6.00 JD</p>
  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = book.price.toFixed(2) + " JD";

  // Bonus (+1): a third line with the category
  const tag = document.createElement("p");
  tag.classList.add("tag");
  tag.textContent = book.category;

  // Put everything inside the card, then the card inside #books
  card.append(title, price, tag);
  booksDiv.append(card);
}
