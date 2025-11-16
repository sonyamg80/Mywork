'use strict';

const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

// makeing object immutable object.freeze
const spendinglimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});

// Simplfy with ternary operator
// const limit = spendinglimits[user] ? spendinglimits[user] : 0;
const getLimit = (limits, user) => limits?.[user] ?? 0;

// Pure Function
const addExpense = function (
  state,
  limits,
  value,
  description,
  user = 'jonas'
) {
  const cleanUser = user.toLowerCase();

  // same code above but with optional chaining
  // const limit = getLimit(user); // nullish coalescing oprator

  return value <= getLimit(limits, cleanUser)
    ? // return then  empty array , use spread operator to put all the elments in there.
      [...state, { value: -value, description, user: cleanUser }]
    : state;
};
const newBudget1 = addExpense(budget, spendinglimits, 10, 'Pizza 🍕');
const newBudget2 = addExpense(
  newBudget1,
  spendinglimits,
  100,
  'Going to movies 🍿',
  'Matilda'
);
const newBudget3 = addExpense(newBudget2, spendinglimits, 200, 'Stuff', 'Jay');

// const checkExpenses = function (state, limits) {
//   return state.map(entry => {
//     return entry.value < -getLimit(limits, entry.user)
//       ? { ...entry, flag: 'limit' }
//       : entry;
//   });
//   // for (const entry of newBudget3)
//   //   if (entry.value < -getLimit(limits, entry.user)) entry.flag = 'limit';
// };

// convert above code to arror function.
const checkExpenses = (state, limits) =>
  state.map(entry =>
    entry.value < -getLimit(limits, entry.user)
      ? { ...entry, flag: 'limit' }
      : entry
  );

const finalBudget = checkExpenses(newBudget3, spendinglimits);
console.log(finalBudget);
//

const logBigExpenses = function (state, BigLimit) {
  const bigExpenses = state
    .filter(entry => entry.value <= -BigLimit)
    .map(entry => entry.description.slice(-2))
    .join('/ ');
  // .reduce((str, cur) => `${str} /${cur.description.slice(-2)}`, '');
  console.log(bigExpenses);
  // let output = '';
  // for (const entry of budget)
  //   output +=
  //     entry.value <= -BigLimit ? `${entry.description.slice(-2)} / ` : '';
  // output = output.slice(0, -2); // Remove last '/ '
  // console.log(output);
};

logBigExpenses(finalBudget, 1000);

// Declarative and functional javaScript Principles :

// Immutability

// const age = 21;
// const beverage = age >= 21 ? 'Beer' : 'Juice';
// console.log(beverage); // "Beer"
