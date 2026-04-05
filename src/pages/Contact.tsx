// 📄 pages/Contact.tsx - Əlaqə Formu
// Bu səhifədə 2 fərqli form var:
// 1. Manual validasiya (useState + validate funksiyası)
// 2. React Hook Form (register + handleSubmit)
// Hər iki yanaşmanı müqayisə edə biləsiniz.

import { useState } from "react"
import { useForm } from "react-hook-form"

// Form data tipi – hər iki form üçün eyni
interface ContactData {
  name: string
  email: string
  message: string
}

// Xəta tipi – hər sahə üçün optional string
type FormErrors = Partial<Record<keyof ContactData, string>>

export default function Contact() {
  return (
    <div className="page">
      <h1>Əlaqə</h1>
      <p>Aşağıda 2 fərqli form yanaşması var – müqayisə edin!</p>

      <div className="forms-grid">
        {/* SOL: Manual validasiya */}
        <ManualForm />

        {/* SAĞ: React Hook Form */}
        <HookFormExample />
      </div>
    </div>
  )
}

// 1. MANUAL VALIDASIYA FORMU
// useState ilə form state + errors state
// handleChange – universal handler (name attribute ilə)
// validate() – submit öncəsi yoxlama
function ManualForm() {
  // -------- FORM STATE --------
  // Bütün sahələr bir obyektdə saxlanılır
  const [form, setForm] = useState<ContactData>({
    name: "",
    email: "",
    message: "",
  })

  // -------- XƏTA STATE --------
  const [errors, setErrors] = useState<FormErrors>({})

  // -------- UĞUR STATE --------
  const [success, setSuccess] = useState(false)

  // -------- UNIVERSAL HANDLER --------
  // Input-un name attribute state key-ə uyğun olmalıdır
  // { [name]: value } – computed property ilə dinamik key
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))

    // Yazdıqca xətanı sil
    if (errors[name as keyof ContactData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  // -------- VALIDASIYA FUNKSİYASI --------
  // Qaydaları yoxla, xətaları errors state-ə yaz
  // true qaytararsa – form düzgündür
  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!form.name.trim()) {
      newErrors.name = "Ad tələb olunur"
    }

    if (!form.email.includes("@")) {
      newErrors.email = "Düzgün email daxil edin"
    }

    if (form.message.length < 10) {
      newErrors.message = "Minimum 10 simvol yazın"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // -------- SUBMIT HANDLER --------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault() // Səhifənin yenilənməsinin qarşısını al

    if (validate()) {
      console.log("Manual form göndərildi:", form)
      setSuccess(true)
      setForm({ name: "", email: "", message: "" })
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  return (
    <div className="card">
      <h2>Manual Validasiya</h2>
      <p className="hint">useState + validate() + errors state</p>

      {/* Uğurlu göndərmə mesajı */}
      {success && <div className="success-msg">✅ Göndərildi!</div>}
      
      <form onSubmit={handleSubmit}>
        {/* Ad sahəsi */}
        <div className="form-group">
          <label>Ad</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "error" : ""}
            placeholder="Adınız"
          />
          {/* Xəta varsa göstər – şərti render */}
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        {/* Email sahəsi */}
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
            placeholder="email@misal.com"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        {/* Mesaj sahəsi */}

        <div className="form-group">
          <label>Mesaj</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            className={errors.message ? "error" : ""}
            placeholder="Mesajınız (min. 10 simvol)"
            rows={3}
          />
          {errors.message && <span className="error-text">{errors.message}
            </span>}
        </div>
        <button type="submit" className="btn">Göndər</button>
      </form>
    </div>
  )
}

// 2. REACT HOOK FORM
// useForm – form state-i avtomatik idarə edir
// register – input-u forma bağlayır + validasiya qaydaları
// handleSubmit – validasiya + callback
// formState.errors – avtomatik xəta məlumatları
function HookFormExample() {
  const [success, setSuccess] = useState(false)

  // useForm hook – bütün form idarəsi buradadır
  const {
    register, // Input-u qeydiyyatdan keçir
    handleSubmit, // Validasiya + submit callback
    formState: { errors }, // Xəta məlumatları (avtomatik)
    reset, // Formu sıfırla
  } = useForm<ContactData>()

  // Submit callback – yalnız validasiya keçdikdə çağırılır
  const onSubmit = (data: ContactData) => {
    console.log(" ✅Hook Form göndərildi:", data)
    setSuccess(true)
    reset() // Formu təmizlə
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="card">
      <h2>React Hook Form</h2>
      <p className="hint">register + handleSubmit + rules</p>

      {success && <div className="success-msg">✅ Göndərildi!</div>}

      {/* handleSubmit(onSubmit) – əvvəlcə validate, sonra onSubmit çağır */}
      <form onSubmit={handleSubmit(onSubmit)}>

        {/* Ad – register ilə bağla + required qaydası */}
        <div className="form-group">
          <label>Ad</label>
          <input
            {...register("name", { required: "Ad tələb olunur" })}
            className={errors.name ? "error" : ""}
            placeholder="Adınız"
          />
          {errors.name && <span className="error-text">{errors.name.message}</span>}
        </div>

        {/* Email – register + required + pattern */}
        <div className="form-group">
          <label>Email</label>
          <input
            {...register("email", {
              required: "Email tələb olunur",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Düzgün email formatı daxil edin",
              },
            })}
            className={errors.email ? "error" : ""}
            placeholder="email@misal.com"
          />
          {errors.email && <span className="error-text">{errors.email.message}</span>}
        </div>
        
        {/* Mesaj – register + required + minLength */}
        <div className="form-group">
          <label>Mesaj</label>
          <textarea
            {...register("message", {
              required: "Mesaj tələb olunur",
              minLength: { value: 10, message: "Minimum 10 simvol" },
            })}
            className={errors.message ? "error" : ""}
            placeholder="Mesajınız (min. 10 simvol)"
            rows={3}
          />
          {errors.message && <span className="error-text">{errors.message.message}</span>}
        </div>
        
        <button type="submit" className="btn">Göndər</button>
      </form>
    </div>
  )
}