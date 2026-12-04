//Anonymous function: Has no name and calls back itself

(function () {
  const secretKey = "xyz-987";
  console.log("App initialized securely");
})();

function addNumbers(a, b) {
  return a + b;
}

const produceResult = (existingGrade, newGrade) => {
  return newGrade - existingGrade;
};

function showSize() {
  document.getElementById("size").textContent =
    `Viewport: ${window.innerWidth} x ${window.innerHeight}px`;
}

showSize();

window.addEventListener("resize", showSize);

//The window is the browser tab (the container), then document is the page inside it.
//Everything you interact with on a webpage (buttons, paragraphs, images, forms) lives inside the document.

//  Document Object Model (DOM) is the browser's live, tree-structure representation of a webpage.
//   It loads an HTML file, it converts every tag, attribut=e, and piece of text into JS objects connected in hierarch giving
//   JS a programming interface to read add, modify or delete anything
//   on the pages in read, add, modify, or delete anything on the page in real time.

// ** Window vs Document objects:
// - window is the global browser window (contains the screen showSize, URL, TimeRanges, and alert)
// - document is actual HTML page loaded inside the window

const title = document.getElementById("title");
const btn = document.getElementById("changeBtn");

btn.onclick = () => {
  title.textContent = `You clicked the button!`;
};

//Selection by tag
// const firstH1 = document.querySelector("h1");
// console.log(firstH1.textContent);

//Selection by class
const firstCard = document.querySelector(".card");
console.log(firstCard.id);

//Selection by id
const purchase = document.getElementById("purchase");
console.log(purchase.textContent);

//Attribute selectors
const anyProduct = document.querySelector("[data-role]");
console.log(anyProduct.id);

const card102 = document.querySelector(`[data-id="102"]`);
console.log(card102.id);

//Inputs with type="text"
const textInput = document.querySelector('input[type="text');
console.log(textInput.id);

const pwd = document.querySelector('input[name="password');
console.log(pwd.id);

//Disabled Buttonns
const disabledBtn = document.querySelector("button[disabled]");
console.log(disabledBtn.textContent);

//Descendant selectors (space)
// find a child anywhere inside an ancestor

const firstH1 = document.querySelector(".card .card-title");
console.log(firstH1.textContent);

const firstFruit = document.querySelector("#fruit-list li");
console.log(firstFruit.textContent);

// Child Selectors (>)
//Strict parent -> child only (on skipping generations)

const direct = document.querySelector("#fruit-list li");
console.log(direct.textContent);

//Looping over a nodelist
const allFruits = document.querySelectorAll(".fruit")

allFruits.forEach((li, i) => {
  console.log(`Item ${i + 1}: ${li.textContent}`);
});
