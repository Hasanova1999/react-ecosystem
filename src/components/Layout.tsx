// ==========================================
// 📁 components/Layout.tsx – Əsas Layout
// ==========================================
// Layout – bütün səhifələrdə görünən ümumi struktur:
// - Navbar (yuxarıda)
// - Outlet (ortada – hər səhifənin kontenti)
// - Footer (aşağıda)

// Outlet – React Router-in child route-u göstərən komponentidir.
// URL dəyişdikdə Outlet yeni səhifəni göstərir,
// amma Navbar və Footer dəyişmir!

import { Outlet } from "react-router"
import Navbar from "./Navbar"
import { useTheme } from "../context/ThemeContext"

export default function Layout() {
  // Context-dən tema məlumatını oxu
  const { isDark } = useTheme()

  return (
    // isDark-a görə className dəyişir — CSS ilə tema tətbiq olur
    <div className={`app ${isDark ? "dark" : "light"}`}>
       {/* Navbar – bütün səhifələrdə göstərilir */}
      <Navbar />

      {/* Outlet – child route-un komponenti BURADA render olur */}
      <main className="main">
        <Outlet />
      </main>
      
      {/* Footer – bütün səhifələrdə göstərilir */}
      <footer className="footer">
        React SPA Praktika — Bootcamp 2025
      </footer>
    </div>
  )
}
