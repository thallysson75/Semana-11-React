import { useState, useEffect } from 'react'

function Timer() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000)
    return () => clearInterval(intervalo) // cleanup
  }, [])

  return <p className="text-sm text-slate-600">Página aberta há {segundos} s</p>
}

export default Timer
