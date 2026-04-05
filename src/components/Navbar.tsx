// ==================================================
// 📄 components/Navbar.tsx - Naviqasiya paneli
// ==================================================
// NavLink – Link kinidir, amma aktiv route-a class əlavə edir.
// <NavLink /> istifadə edərək URL bu linkə uyğun gəldikdə true olur.
// Həmin saytda aktiv səhifəni fərqli stillə göstərə bilərik.
//
// ❌ <a href="/about"> - səhifəni tam yenidən yükləyir (MPA)
//✅  <NavLink to="/about"> - yalnız komponent dəyişir (SPA)
import { NavLink } from "react-router"
import { useTheme } from "../context/ThemeContext"

export default function Navbar() {
  // Contextdən tema funksiyasını oxu
  const { isDark, toggleTheme } = useTheme()

  return (
    <nav className="navbar">
      <span className="navbar-brand">🔆 React SPA</span>

      {/* Naviqasiya linkləri */}
      <div className="navbar-links">
        {/* NavLink – isActive ilə aktiv class əlavə edir
          end prop – yalnız tam uyğunluqda aktiv sayılır
          (hər halda “/” hər yerdə aktiv görünür)
        */}
        <NavLink 
         to="/"
         end 
         className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >

          Ana Səhifə
        </NavLink>

        <NavLink
         to="/about" 
         className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >

          Haqqında
        </NavLink>

        <NavLink
         to="/contact" 
         className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >

          Əlaqə
        </NavLink>

      </div>
      {/* Tema dəyişdirmə düyməsi – Context-dən gələn funksiyanı */}
      <button className="theme-btn" onClick={toggleTheme}>
        {isDark ? "🌙" : "🌞"}
      </button>
    </nav>
  )
}
