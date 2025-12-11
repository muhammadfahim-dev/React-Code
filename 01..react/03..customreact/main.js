function reactRender(reactElement, rootElement) {
  let newElement = document.createElement(reactElement.type);
  //   newElement.setAttribute("href", reactElement.props.href);
  //   newElement.setAttribute("target", reactElement.props.target);
  //   newElement.innerHTML = reactElement.children;

  for (const prop in reactElement.props) {
    newElement.setAttribute(prop, reactElement.props[prop]);
  }

  newElement.innerHTML = reactElement.children;
  rootElement.appendChild(newElement);
}

const reactElement = {
  type: "a",
  props: {
    href: "https://www.google.com",
    target: "_blank",
  },
  children: "click me to visit google",
};

rootElement = document.querySelector("#root");

reactRender(reactElement, rootElement);
