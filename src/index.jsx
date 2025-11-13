import React from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"

import "./styles/style.css" // import styling global

// Buat root React untuk render aplikasi
const root = createRoot(document.getElementById("root"))

// Render aplikasi ke root dengan StrictMode dan BrowserRouter
root.render(
  <React.StrictMode>
    <BrowserRouter> {/* Router untuk navigasi halaman */}
      <App /> {/* Komponen utama aplikasi */}
    </BrowserRouter>
  </React.StrictMode>
)
