// fonction.js

export const Search = (table, id) => {
  return table.find(item => item.id === id);
};
