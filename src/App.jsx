import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { findLongestWord } from "./Ecmascript/exo1";
import { countOccurrences } from "./Ecmascript/exo2";
import { calculateTotal } from "./Ecmascript/exo3";
import { Tab } from "./Ecmascript/exo4";
import { Search } from "./Ecmascript/fonction";

function App() {
   console.log(findLongestWord(["React", "JavaScript", "Workshop"]));

  console.log(countOccurrences([["a","b"],["a","c"],["b","a"]]));

  console.log(calculateTotal([45,60,30,80]));

  console.log(Search(Tab, 2));

  return (
    <h1>Check Console 👀</h1>
  );
}


export default App
