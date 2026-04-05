import { createBrowserRouter } from "react-router"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

// Route konfiqurasiyası - obyekt array
export const router = createBrowserRouter([
  {
    path: "/",             // Ana yol
    element: <Layout />,  // Bütün səhifələr Layout içində göstərilir
    children: [
      // index: true – “/” yoluna daxil olanda göstərilən default səhifə
      { index: true, element: <Home /> },

      // /about yolu – Haqqında səhifəsi
      { path: "about", element: <About /> },

      // /contact yolu – Əlaqə formu səhifəsi
      { path: "contact", element: <Contact /> },
      
      // * – yuxarıdakı heç biri uyğun gəlmədikdə (404)
      { path: "*", element: <NotFound /> },
    ],
  },
])
