import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {  
  let [count, setCount] = useState(0);

  function increaseValue() {


    setCount( count + 1)
    setCount( count + 2)
    setCount( count + 3)
  }

  function decreaseValue() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <>
      <h1>counter App</h1>

      <h2>value {count}</h2>

      <button onClick={increaseValue}>increase</button>
      <button onClick={decreaseValue}>decrease</button>
    </>
  );
}

export default App;
