import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "@xyflow/react/dist/style.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { ReactFlowProvider } from "@xyflow/react";
import { RecoilRoot } from "recoil";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <RecoilRoot>
        <ReactFlowProvider>
          <App />
        </ReactFlowProvider>
      </RecoilRoot>
    </BrowserRouter>
  </StrictMode>
);
