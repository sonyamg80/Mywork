// Exporting Module

// --- Named Exports --------------///////////////
console.log('Exporting Module');
// blocking code

console.log('Start  fetching users ');
await fetch('https://jsonplaceholder.typicode.com/posts');
console.log(' Finish fetching ');

const shippingCost = 10;
export const cart = [];

export const addToCart = function (product, quantitiy) {
  cart.push({ product, quantitiy });
  console.log(`${quantitiy} ${product} added to cart`);
};

const totalPrice = 237;
const totalQuantity = 23;

export { totalPrice, totalQuantity as tq };

//
// Default Exports

export default function (product, quantitiy) {
  cart.push({ product, quantitiy });
  console.log(`${quantitiy} ${product} added to cart`);
}
