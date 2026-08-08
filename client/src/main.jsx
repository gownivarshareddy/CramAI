import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App.jsx";

import { StudyProvider } from "./context/StudyContext";
import { AuthProvider } from "./context/AuthContext";


createRoot(
  document.getElementById("root")
).render(

  <StrictMode>

    <BrowserRouter>

      <AuthProvider>

        <StudyProvider>


          <Toaster

            position="top-right"

            reverseOrder={false}

            toastOptions={{

              duration:3000,

              style:{

                background:"#0f172a",

                color:"#fff",

                border:
                "1px solid #1e293b",

              },

            }}

          />


          <App />


        </StudyProvider>


      </AuthProvider>


    </BrowserRouter>


  </StrictMode>

);