// importing Module
console.log('importing Module');

import * as ShoppingCart from './shoppingCart.js';

ShoppingCart.addToCart('bread', 5);
console.log(ShoppingCart.totalPrice);

import add, { cart } from './shoppingCart.js';
add('black pantyhose', 5);
add('bread', 1);
add('Pizza', 2);

console.log(cart);

import cloneDeep from './node_modules/lodash-es/cloneDeep.js';

const state = {
  cart: [
    { product: 'bread', quantity: 5 },
    { product: 'pizza', quantity: 5 },
  ],
  user: { loggedIn: true },
};

// useing assigned does not create a clone /
// this is a live connection to the orgrunal
const stateClone = Object.assign({}, state);
const stateDeepClone = cloneDeep(state);
state.user.loggedIn = false;
console.log(stateClone);

console.log(stateDeepClone);

if (module.hot) {
  module.hot.accept();
}

// Babel.js compiler

class Person {
  greeting = 'Hey';
  constructor(name) {
    this.name = name;
    console.log(`${this.greeting}, ${this.name}`);
  }
}
const sonya = new Person('sonya');

// polyfilling

// use core-js/stable
import 'core-js/stable';
// polifilling async function
import 'regenerator-runtime/runtime';
