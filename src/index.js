import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import { Application } from '@splinetool/runtime';


const root = ReactDOM.createRoot(document.getElementById('root'));
const canvas = document.getElementById('canvas3d');
    const app = new Application(canvas);
    app.load('https://prod.spline.design/o9mI3oLwmZNCrsiK/scene.splinecode');
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

