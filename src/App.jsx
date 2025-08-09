import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const URL = 'https://dummyjson.com/test'

  const [dummy, setDummy] = useState('')

  useEffect(()=>{

    const fun = async () =>{
      const data = await fetch(URL);
      data.json().then((result)=>{
        setDummy(result)
      })
    }

    fun() // output = {method: "GET", status: "ok"}

  },[])

  return (
    <div>
      <h1>Rest API</h1>
      <p>Status is {dummy.status} </p>
      <p>Method is {dummy.method} </p>

    </div>
  )
}

export default App
