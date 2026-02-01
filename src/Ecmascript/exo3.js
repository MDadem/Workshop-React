// exo3.js

export const calculateTotal = (students) => {
  return students
    .map(note => note < 50 ? note + 15 : note)
    .filter(note => note > 50)
    .reduce((total, note) => total + note, 0);
};

// Test
const notes = [45, 60, 30, 80];
console.log(calculateTotal(notes));
