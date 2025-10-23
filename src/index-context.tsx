import React from "react";
import ReactDOM from "react-dom/client";
import { CardProvider } from "./context/CardContext";
import { FirstPage, SecondPage } from "./pages";
import { BrowserRouter, Routes, Route } from "react-router";
import "./styles.css";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <CardProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FirstPage />} />
          <Route path="/1" element={<FirstPage />} />
          <Route path="/2" element={<SecondPage />} />
        </Routes>
      </BrowserRouter>
    </CardProvider>
  </React.StrictMode>
);
