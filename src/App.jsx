import { useState } from "react";
import "./App.css";
import AppHeader from "./AppHeader";

function App() {
  let [counter, setCounter] = useState(15);

  const addValue = () => {
    if (counter < 20) setCounter(counter + 1);
  };

  const removeValue = () => {
    if (counter > 0) setCounter(counter - 1);
  };

  return (
    <div>
      <h2>Value Updater</h2>
      <button onClick={addValue}>Add Value {counter}</button>
      <br />
      <button onClick={removeValue}>Remove Value {counter}</button>
    </div>
  );
}

export default App;
