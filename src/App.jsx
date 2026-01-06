import { useState } from "react";
import Body from "./Body.jsx";
import Heading from "./Heading.jsx";
import RadioEffect from "./RadioEffect.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <span className="banner">
        <Heading />
        <RadioEffect />
      </span>
      <Body />
    </div>
  );
}

export default App;
