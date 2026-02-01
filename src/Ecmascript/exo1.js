// exo1.js

export const findLongestWord = (words) => {
  let [...array] = words;

  const mapped = array.map(word => ({
    mot: word,
    longueur: word.length
  }));

  const longest = mapped.reduce((acc, current) =>
    current.longueur > acc.longueur ? current : acc
  );

  return longest;
};

// Test
console.log(findLongestWord(["React", "JavaScript", "Vite", "Workshop"]));
