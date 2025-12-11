import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import React from "react";

const MyApp = () => {
  const myName = "fahim";
  return <h1> Hello world || {myName} </h1>;
};

const reactElement = {
  type: "a",
  props: {
    href: "https://www.google.com",
    target: "_blank",
  },
  children: "click me to visit google",
};

const specialElement =( <h1>Hello from react</h1>)

const newElement = (<h1> Hello from the new another Element</h1>
)
const newVar = "|| muhammad fahim";

const newReactElement = React.createElement(
  "a",
  {
    href: "https://www.google.com",
    target: "_blank",
  },
  "click me to visit google",
  newVar
);

createRoot(document.getElementById("root")).render(
  specialElement
);
