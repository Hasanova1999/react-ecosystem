import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router"
import { router } from "./router" // Route konfiqurasiyası
import { ThemeProvider } from "./context/ThemeContext" // Theme context
import "./index.css" // Qlobal stillər

// React tətbiqini #root div-ə render et
createRoot(document.getElementById("root")!).render(
  // ThemeProvider - bütün komponentlər tema məlumatını oxuya bilsin
  <ThemeProvider>
    {/* RouterProvider - route-ları aktivləşdirir */}
    <RouterProvider router={router} />
  </ThemeProvider>
)
