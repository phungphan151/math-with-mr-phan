import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { domAnimation, LazyMotion } from "framer-motion";
import { App } from "./App.tsx";
import "./index.css";

// Components use `framer-motion/m` with only the basic animations, which keeps app.js about 50 KB smaller than the full `motion`.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  </StrictMode>,
);
