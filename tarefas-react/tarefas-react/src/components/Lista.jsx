function Lista({ tarefas, aoAlternar, aoRemover }) {
  if (tarefas.length === 0) {
    return <p className="text-slate-500">Adicione sua primeira tarefa.</p>
  }

  return (
    <ul className="rounded-lg bg-white p-4 shadow">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex justify-between gap-2 py-1">
          <label className="flex gap-2">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => aoAlternar(tarefa.id)} />
            <span className={tarefa.concluida ? 'text-slate-400 line-through' : ''}>{tarefa.texto}</span>
          </label>
          <button className="text-red-600" onClick={() => aoRemover(tarefa.id)}>Remover</button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
