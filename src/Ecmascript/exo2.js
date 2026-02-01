// exo2.js

export const countOccurrences = (input) => {
  return input
    .flat()
    .reduce((acc, value) => {
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
};

// Test
const input = [["a", "b"], ["a", "c"], ["b", "a"]];
console.log(countOccurrences(input));
