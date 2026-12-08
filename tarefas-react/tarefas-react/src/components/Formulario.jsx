import { useState } from 'react'

function Formulario({ aoAdicionar }) {
  const [texto, setTexto] = useState('')

  function enviar(evento) {
    evento.preventDefault()
    if (!texto.trim()) return
    aoAdicionar(texto.trim())
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="flex gap-2">
      <input
        className="flex-1 rounded border border-slate-300 px-3 py-2"
        placeholder="Nova tarefa"
        aria-label="Nova tarefa"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">Adicionar</button>
    </form>
  )
}

export default Formulario
