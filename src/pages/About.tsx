//  pages/About.tsx - Haqqında Səhifəsi
// Sadə statik səhifə.
// Bu səhifə Router-dan "/about" yoluna uyğun gəldikdə göstərilir.
import { useTheme } from "../context/ThemeContext"

export default function About() {
  const { isDark } = useTheme()

  return (
    <div className="page">
      <h1>Haqqında</h1>
      <p>Bu tətbiq React Ecosystem dərsinin praktika hissəsi üçün yaradılıb.</p>

      <div className="card">
        <h2>Dərsdə öyrənilən mövzular:</h2>

        <h3>React Router v7</h3>
        <p>
          SPA navigasiya – <code>createBrowserRouter</code>, <code>RouterProvider</code>,
          <code>Link</code>, <code>NavLink</code>, <code>Outlet</code>, <code>useParams</code>
        </p>

        <h3>Controlled Forms</h3>
        <p>
          <code>useState</code> ilə form state, <code>onChange</code> handler,
           manual <code>validate()</code> funksiyası
        </p>

        <h3>React Hook Form</h3>
        <p>
          <code>useForm</code>, <code>register</code>, <code>handleSubmit</code>, 
          deklarativ validasiya qaydaları
        </p>
        
        <h3>Context API</h3>
        <p>
          <code>createContext</code> → <code>Provider</code> → <code>useContext</code>
        </p>
      </div>

{/* Context demo — tema məlumatını göstər */}
<div className="card">
  <h2>🎨 Hazırkı Tema</h2>
  <p>
    Context-dən oxunan dəyər:{""}
    <strong>{isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}</strong>
  </p>
  <p className="hint">
    Yuxarıdakı {isDark ? "☀️" : "🌙"} düyməsinə basıb dəyişdirin!
  </p>
</div>
</div>
  )
}
