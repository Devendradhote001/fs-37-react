import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Nav from "./Nav";

createRoot(document.getElementById("root")).render(
  <App age={20} name="ravi" />,
);
