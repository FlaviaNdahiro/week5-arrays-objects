const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
];

// QUESTION 1: Print every product name using forEach()

console.log("QUESTION 1: Product Names");

products.forEach((product) => {
  console.log(product.name);
});


// QUESTION 2: Make an array of names in UPPERCASE using map()

console.log("QUESTION 2: Product Names in Uppercase");

const uppercaseNames = products.map((product) => {
  return product.name.toUpperCase();
});

console.log(uppercaseNames);


// QUESTION 3: Get all fruits using filter()

console.log("QUESTION 3: Fruits");

const fruits = products.filter((product) => {
  return product.category === "fruit";
});

console.log(fruits);


// QUESTION 4: Get products that are out of stock

console.log("QUESTION 4: Out of Stock Products");

const outOfStock = products.filter((product) => {
  return product.stock === 0;
});

console.log(outOfStock);


// QUESTION 5: Find the product with id 5

console.log("QUESTION 5: Product with ID 5");

const productFive = products.find((product) => {
  return product.id === 5;
});

console.log(productFive);