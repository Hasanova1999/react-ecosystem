// 📄 pages/Home.tsx - Ana Səhifə
// Bu sadə bir komponentdir.
// Router-dan "/" yoluna uyğun gəldikdə göstərilir.
export default function Home() {
  return (
    <div className="page">
      <h1>🏡 Ana Səhifə</h1>
      <p>React SPA praktika tətbiqinə xoş gəlmisiniz!</p>
      <div className="card">
        <h2>Bu tətbiqda nələr var?</h2>
        <ul>
          <li>
            <strong>React Router</strong> – səhifələr arası navigasiya
          </li>
          <li>
            <strong>Forms</strong> – manual validasiya ilə əlaqə formu
          </li>
          <li>
            <strong>React Hook Form</strong> – library ilə form
          </li>
          <li>
            <strong>Context API</strong> – tema dəyişdirmə (dark/light)
          </li>
        </ul>
      </div>
      <div className="card">
        <h2>📂 Fayl Strukturu</h2>
      </div>
    </div>
  )
}
