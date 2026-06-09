import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import './App.css'
import Form from './Components/Form';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hellow World</h1>
      <div className="container my-5">
        <h1>React Bootstrap Working</h1>

        <Button variant="primary">
          Click Me
        </Button>

        <Form />
      </div>
    </>
  )
}

export default App




