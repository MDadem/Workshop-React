// exo4.js
import { Search } from "./fonction";



let lastId = 0;

export const Tab = [
  { id: ++lastId, name: "Ali", age: 22 },
  { id: ++lastId, name: "Sara", age: 21 }
];

// Ajouter un élément
Tab.push({ id: ++lastId, name: "Youssef", age: 23 });

console.log(Tab);
console.log(Search(Tab, 2));