/* =========================================
   CHANGE HEADING TEXT
========================================= */
//document -> to interact with html
// getElementById() -> to to connect with particular tag

//1 step => get the node that we want to change(tag)
const mainHeading = document.getElementById("main-heading");

//2 step => creation manipulator
const textManipulator = document.getElementById("change-text-btn");

//3 step => To manipulate the html content, style , we have event listners

textManipulator.addEventListener("click", function () {
  mainHeading.innerText = "JavaScript Changed This Text";
});

const heading = document.getElementById("main-heading");

const changeTextBtn = document.getElementById("change-text-btn");

changeTextBtn.addEventListener("click", function () {
  heading.innerText = "JavaScript Changed This Text";
});

/* =========================================
   BACKGROUND COLOR CHANGER
========================================= */
const bgText = document.getElementById("bg-text");
const colorBtn = document.getElementById("color-btn");

colorBtn.addEventListener("click", function () {
  bgText.style.backgroundColor = "lightblue";
});

/* =========================================
   COUNTER APP
========================================= */

const counter = document.getElementById("counter");

const increaseBtn = document.getElementById("increase-btn");

const decreaseBtn = document.getElementById("decrease-btn");

const resetBtn = document.getElementById("reset-btn");

let count = 0;

increaseBtn.addEventListener("click", function () {
  count++;

  counter.innerText = count;
});

decreaseBtn.addEventListener("click", function () {
  count--;

  counter.innerText = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;

  counter.innerText = count;
});

/* =========================================
   SHOW / HIDE PASSWORD
========================================= */

const passwordInput = document.getElementById("password");

const togglePasswordBtn = document.getElementById("toggle-password-btn");

togglePasswordBtn.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
});

/* =========================================
   FORM VALIDATION
========================================= */

const form = document.getElementById("form");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  /*
    Prevent page refresh
  */

  event.preventDefault();

  if (nameInput.value === "" || emailInput.value === "") {
    message.innerText = "Please fill all fields";

    message.style.color = "red";
  } else {
    message.innerText = "Form Submitted Successfully";

    message.style.color = "green";
  }
});

/* =========================================
   QUERY SELECTOR
========================================= */

/*
  querySelector()

  Selects FIRST matching element
*/

const firstParagraph = document.querySelector(".text");

const changeColorBtn = document.getElementById("change-color-btn");

changeColorBtn.addEventListener("click", function () {
  firstParagraph.style.color = "red";

  firstParagraph.style.fontSize = "30px";
});

/* =========================================
   QUERY SELECTOR ALL
========================================= */

/*
  querySelectorAll()

  Selects ALL matching elements
*/

const allBoxes = document.querySelectorAll(".box");

const changeBoxBtn = document.getElementById("change-box-btn");

changeBoxBtn.addEventListener("click", function () {
  /*
    Loop through all boxes
  */

  allBoxes.forEach(function (box) {
    box.style.backgroundColor = "black";

    box.style.transform = "scale(1.1)";
  });
});
