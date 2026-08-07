import { ChangeEvent, FormEvent, useState } from 'react'

type FormValues = {
  name: string
  email: string
  company: string
  message: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  company: '',
  message: ''
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormValues>(initialValues)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Completa tu nombre, correo y mensaje para agendar la conversación.')
      setSubmitted(false)
      return
    }

    const subject = encodeURIComponent(`Diagnóstico EXESOFT - ${formData.company.trim() || 'Consulta general'}`)
    const body = encodeURIComponent(
      `Nombre: ${formData.name.trim()}\nCorreo: ${formData.email.trim()}\nEmpresa: ${formData.company.trim() || 'No especificada'}\n\nMensaje:\n${formData.message.trim()}`
    )

    window.location.href = `mailto:contacto@exesoft.cl?subject=${subject}&body=${body}`
    setSubmitted(true)
    setError('')
    setFormData(initialValues)
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
      <div className="space-y-6">
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          Conversación estratégica
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Alineemos cumplimiento, riesgo y operación.
        </h2>
        <p className="text-lg text-gray leading-8 max-w-xl">
          Evaluamos su contexto actual, identificamos brechas críticas y proponemos un camino claro para fortalecer su postura frente a la Ley 21.719.
        </p>

        <div className="glass rounded-2xl border border-white/10 p-6 space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray">Respuesta</p>
            <p className="mt-2 text-xl font-semibold text-white">En 24 horas hábiles</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray">Canal</p>
            <p className="mt-2 text-xl font-semibold text-white">contacto@exesoft.cl</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray">Modalidad</p>
            <p className="mt-2 text-xl font-semibold text-white">Virtual o presencial en Chile</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass rounded-[28px] border border-white/10 bg-surface/70 p-6 md:p-8 space-y-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm text-gray">
            <span className="mb-2 block text-white">Nombre</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="María Pérez"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray/70 focus:border-primary"
            />
          </label>

          <label className="block text-sm text-gray">
            <span className="mb-2 block text-white">Correo</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@empresa.cl"
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray/70 focus:border-primary"
            />
          </label>
        </div>

        <label className="block text-sm text-gray">
          <span className="mb-2 block text-white">Empresa</span>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Nombre de la organización"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray/70 focus:border-primary"
          />
        </label>

        <label className="block text-sm text-gray">
          <span className="mb-2 block text-white">Mensaje</span>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            placeholder="Cuéntanos qué necesitas evaluar o qué riesgo deseas resolver."
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-0 placeholder:text-gray/70 focus:border-primary"
          />
        </label>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        {submitted ? (
          <p className="text-sm text-emerald-400">Gracias. Se abrirá tu cliente de correo para enviar la solicitud.</p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-full bg-primary px-6 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-glow"
        >
          Solicitar diagnóstico ejecutivo
        </button>
      </form>
    </div>
  )
}
