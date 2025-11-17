let products = [
  { name: "Keyboard", price: 1200, category: "Electronics" },
  { name: "Shirt", price: 500, category: "Apparel" },
  { name: "Cap", price: 300, category: "Apparel" },
];

let totalElectronicsPrice = products
  .filter((product) => product.category === "Electronics")
  .map((product) => product.price)
  .reduce((sum, price) => sum + price, 0);

console.log(totalElectronicsPrice);
