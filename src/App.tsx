import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Chargement...')

  useEffect(() => {
    fetch('/api/test')
        .then((res) => {
          if (!res.ok) throw new Error(`Erreur ${res.status}`)
          return res.json()
        })
        .then((data: { message: string }) => setMessage(data.message))
        .catch((err: Error) => setMessage(err.message))
  }, [])

  return <h1>{message}</h1>
}

export default App
