/* =========================================
   ARRAYS
========================================= */

const fruits = ["Apple", "Banana", "Mango", "Orange","Apple", "Banana", "Mango", "Orange"];
const fruitList = document.getElementById("fruit-list");

const showArrayBtn = document.getElementById("show-array-btn");

showArrayBtn.addEventListener("click", function () {
  fruitList.innerHTML = "";

  fruits.forEach(function (fruit) {
    fruitList.innerHTML += `<li>${fruit}</li>`; //template leterals
  });
});

/* =========================================
   OBJECTS
========================================= */

const user = {
  name: "Prem",

  age: 23,

  city: "Vijayawada",
};

const userDetails = document.getElementById("user-details");

const showUserBtn = document.getElementById("show-user-btn");

showUserBtn.addEventListener("click", function () {
  userDetails.innerHTML = `

    <h3>Name: ${user.name}</h3>

    <p>Age: ${user.age}</p>

    <p>City: ${user.city}</p>

  `;
});

/* =========================================
   PRODUCTS ARRAY
========================================= */
const aghcollege = [
{
  name:"prem",
  class:1,

},
{
  name:"prem",
  class:1,
  
}

]




/* =========================================
   MAP METHOD
========================================= */



const arr = [1,2,3,4] //[1,4,9,16]
const arrAlpha = ["Bhavasri","Prem"] //["Bhavasri-AGH","Prem-AGH"]
// arr.forEach(function(i){
//   console.log(i)
// })

//map is manipulate each item of array and returns a new manipulated array

const squareArr = arr.map(function(i){
  return i**2
})

const result = arrAlpha.map(function(name){
  return name+"-AGH"
})

const filterArr = arr.filter(function(i){
  return i<2
})

console.log(filterArr)









const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
  },

  {
    id: 2,
    name: "Phone",
    price: 20000,
  },

  {
    id: 3,
    name: "Tablet",
    price: 30000,
  },
];

const resultofFinding = products.find(function(prod){
  return prod.name==="Tablet";
})

console.log("Laptop:",resultofFinding)




const productContainer = document.getElementById("product-container");

products.map(function (product) {
  productContainer.innerHTML += `

    <div class="card">

      <h3>${product.name}</h3>

      <p>Price: ₹${product.price}</p>

    </div>

  `;
});

/* =========================================
   FILTER METHOD
========================================= */

const filterBtn = document.getElementById("filter-btn");

const filterProducts = document.getElementById("filter-products");

filterBtn.addEventListener("click", function () {
  filterProducts.innerHTML = "";

  const expensiveProducts = products.filter(function (product) {
    return product.price > 25000;
  });

  expensiveProducts.forEach(function (product) {
    filterProducts.innerHTML += `

      <div class="card">

        <h3>${product.name}</h3>

        <p>Price: ₹${product.price}</p>

      </div>

    `;
  });
});

/* =========================================
   FIND METHOD
========================================= */

const findBtn = document.getElementById("find-btn");

const findResult = document.getElementById("find-result");

findBtn.addEventListener("click", function () {
  const foundProduct = products.find(function (product) {
    return product.id === 2;
  });

  findResult.innerText = `Found Product: ${foundProduct.name}`;
});


