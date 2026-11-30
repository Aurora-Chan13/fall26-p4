import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState ('Brewers Win the world series')
  return (
    <>
    <header />
    <section id="center">
      <h1>Hello World</h1>
      
      <input type="text" placeholder="typesomething..." value={message} onChange={(e) => setMessage(e.target.value)} />
   
    <hr />
    <h2>{message}</h2>
    <hr />
 </section>
 

    </>
  )
}

export default App
