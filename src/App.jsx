import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { findLongestWord } from "./Ecmascript/exo1";
import { countOccurrences } from "./Ecmascript/exo2";
import { calculateTotal } from "./Ecmascript/exo3";
import { Tab } from "./Ecmascript/exo4";
import { Search } from "./Ecmascript/fonction";
import CompFonc from "./Components/compFonc.jsx";
import ComposantClass from "./Components/ComposantClasse.jsx";
import CompoBouton from "./Components/CompoBouton.jsx";
import NotesManager from "./Components/NotesManager.jsx";
import ColorBox from "./Components/ColorBox.jsx";
import Counter from "./Components/Counter.jsx";
import ListManager from "./Components/ListManager.jsx";
function App() {
  //  console.log(findLongestWord(["React", "JavaScript", "Workshop"]));

  // console.log(countOccurrences([["a","b"],["a","c"],["b","a"]]));

  // console.log(calculateTotal([45,60,30,80]));

  // console.log(Search(Tab, 2));

  return (
    <div className="app-container">
      <header className="app-header">
        <img src={reactLogo} className="logo react" alt="React logo" />
        <h1>Workshop React — Components</h1>
      </header>

      <main className="components-grid">
        {/* <div className="component-card">
          <CompFonc />
        </div>

        <div className="component-card">
          <ComposantClass />
        </div>

        <div className="component-card">
          <CompoBouton />
        </div> */}

        <div className="component-card">
          <Counter />
          <hr
            style={{
              width: "100%",
              border: "none",
              borderTop: "1px solid rgba(0,0,0,0.06)",
              margin: "8px 0",
            }}
          />
          <Counter initialCount={10} Step={2} />
        </div>

        <div className="component-card">
          <ListManager
            initialItems={["React", "Angular", "VueJs"]}
            placeholder="Ajouter un framework..."
          />
        </div>
        <div className="component-card">
          <ColorBox
            initialColor="#3498db"
            colorOptions={["#e74c3c", "#2ecc71", "#f1c40f"]}
          />
        </div>
        <div className="component-card">
          <NotesManager initialNotes={[12, 15, 18]} />
        </div>
      </main>
    </div>
  );
}

export default App;
