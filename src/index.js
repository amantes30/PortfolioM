import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { Application } from "@splinetool/runtime";

const root = ReactDOM.createRoot(document.getElementById("root"));
const canvas = document.getElementById("canvas3d");
const app = new Application(canvas);
//app.load("https://prod.spline.design/o9mI3oLwmZNCrsiK/scene.splinecode");
root.render(<App />);


