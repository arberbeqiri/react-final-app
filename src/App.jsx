import { useState } from 'react'
import './App.css'
import Input from './components/Input'
import Button from './components/Button'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Button type="button" onClick={onClickEvent}><p>Click here</p></Button>
      <Input
        id="id"
        type="text"
        placeholder="Enter your name"
        value='name'
        onChange={onChangeInput}
      />
    </>
  )
}

export default App
