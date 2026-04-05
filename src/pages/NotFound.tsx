// 📄 pages/NotFound.tsx - 404 Səhifəsi
// Heç bir route uyğun gəlmədikdə göstərilir.
// router.tsx-dəki { path: '*' } bunu aktivləşdirir.
// Link - ana səhifəyə qayıtmaq üçün.
import { Link } from "react-router"
export default function NotFound() {
  return (
    <div className="page not-found">
      <h1>404</h1>
      <p>Axtardığınız səhifə tapılmadı 😞</p>
      {/* Link - <a> yerinə istifadə et (SPA navigasiya) */}
      <Link to="/" className="btn">
        🏠 Ana Səhifəyə Qayıt
      </Link>
    </div>
  )
}
