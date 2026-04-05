import { createContext, useContext, useState } from "react"
// TİP TƏYİNİ
// Context-dən oxunacaq məlumatın tipi
interface ThemeContextType {
  isDark: boolean // Hazırki tema: true = dark, false = Light
  toggleTheme: () => void // Temanı dəyişən funksiya
}

// 1. ADDIM: YARAT
// createContext – default dəyarı ilə context yaradılır
const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  toggleTheme: () => {},
})

// 2. ADDIM: PROVIDER
// ThemeProvider – children-ı ThemeContext.Provider ilə əhatə edir
// State burada saxlanılır, daha bütün child komponentlərə ötürülür
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(true)

  // Temanı dəyişən funksya
  const toggleTheme = () => setIsDark((prev) => !prev)


  return (
    // value – bütün consumer komponentlər bu dəyəri oxuyacaq
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 3. ADDIM: CUSTOM HOOK
// useTheme – useContext (ThemeContext)-dan daha rahat istifadə
// İstənilən komponentdə: const { isDark, toggleTheme } = useTheme()
export function useTheme() {
  return useContext(ThemeContext)
}
