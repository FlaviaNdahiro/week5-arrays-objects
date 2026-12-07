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



 // QUESTION 6: Find the index of Beans using findIndex()


console.log("QUESTION 6: Index of Beans");
const beansIndex = products.findIndex((product) => {
  return product.name === "Beans";
});
console.log(beansIndex);

// QUESTION 7: Check if any product costs more than 1000 using some()


console.log("QUESTION 7: Any Product Above 1000");
const hasExpensiveProduct = products.some((product) => {
  return product.price > 1000;
});
console.log(hasExpensiveProduct);

// QUESTION 8: Check if all products have a rating above 3 using every()


console.log("QUESTION 8: All Products Rated Above 3");
const allRatedAboveThree = products.every((product) => {
  return product.rating > 3;
});
console.log(allRatedAboveThree);

// QUESTION 9: Calculate the total value of all products using reduce()


console.log("QUESTION 9: Total Market Value");
const totalMarketValue = products.reduce((total, product) => {
  return total + product.price * product.stock;
}, 0);
console.log(totalMarketValue);

// QUESTION 10: Calculate the average product rating using reduce()


console.log("QUESTION 10: Average Product Rating");
const totalRating = products.reduce((total, product) => {
  return total + product.rating;
}, 0);
const averageRating = totalRating / products.length;
console.log(averageRating.toFixed(2));




// QUESTION 11: Find the most expensive product using reduce()
console.log("QUESTION 11: Most Expensive Product");
const mostExpensive = products.reduce((mostExpensive, product) => {
  return product.price > mostExpensive.price ? product : mostExpensive;
});
console.log(mostExpensive);

// QUESTION 12: Sort products by price from lowest to highest
console.log("QUESTION 12: Products Sorted by Price");
const sortedByPrice = [...products].sort((a, b) => {
  return a.price - b.price;
});
console.log(sortedByPrice);

// QUESTION 13: Group products by category
console.log("QUESTION 13: Products Grouped by Category");
const groupedProducts = products.reduce((groups, product) => {
  if (!groups[product.category]) {
    groups[product.category] = [];
  }

  groups[product.category].push(product);
  return groups;
}, {});
console.log(groupedProducts);

// QUESTION 14: Get names of available products costing less than 500
// Use filter() and map() together


console.log("QUESTION 14: Available Products Below 500");
const affordableProducts = products
  .filter((product) => product.stock > 0 && product.price < 500)
  .map((product) => product.name);

console.log(affordableProducts);

// QUESTION 15: Apply a 10% discount without changing original products



console.log("QUESTION 15: Products With 10% Discount");
const discountedProducts = products.map((product) => {
  return {
    ...product,
    price: product.price * 0.9,
  };
});

console.log(discountedProducts);

// Confirm that the original product prices remain unchanged


console.log("Original Product Prices");
console.log(products.map((product) => product.price));



 // DAY 1 CHALLENGE: Search products by name
function searchProducts(query) {
  return products.filter((product) => {
    return product.name.toLowerCase().includes(query.toLowerCase());
  });
}

// Test the search function
console.log("CHALLENGE: Search Products");

console.log("Search for rice:");
console.log(searchProducts("rice"));

console.log("Search for bea:");
console.log(searchProducts("bea"));

console.log("Search for xyz:");
console.log(searchProducts("xyz"));

