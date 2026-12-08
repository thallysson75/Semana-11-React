import { useState, useEffect } from 'react'
import Formulario from './components/Formulario.jsx'
import Lista from './components/Lista.jsx'
import Timer from './components/Timer.jsx'

function App() {
  // Estado no pai (lifting state up): Formulario e Lista compartilham
  const [tarefas, setTarefas] = useState([])
  const pendentes = tarefas.filter((t) => !t.concluida).length

  useEffect(() => {
    document.title = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`
  }, [pendentes])

  function adicionar(texto) {
    setTarefas((atuais) => [...atuais, { id: crypto.randomUUID(), texto, concluida: false }])
  }

  function alternar(id) {
    setTarefas((atuais) =>
      atuais.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    )
  }

  function remover(id) {
    setTarefas((atuais) => atuais.filter((t) => t.id !== id))
  }

  return (
    <main className="mx-auto max-w-lg space-y-4 p-4">
      <h1 className="text-2xl font-bold">Gerenciador de tarefas</h1>
      <Timer />
      <Formulario aoAdicionar={adicionar} />
      <Lista tarefas={tarefas} aoAlternar={alternar} aoRemover={remover} />
    </main>
  )
}

export default App
