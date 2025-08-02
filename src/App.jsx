import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './Slice'

function App() {

  const reduxData = useSelector((state)=>state.alu.value)
  const dispatch  = useDispatch()

  const[inputData,setInputData] = useState('')

  const handleAdd = ()=>{
    dispatch(increment())
  }
  const handlesub = ()=>{
    if(reduxData > 0){
      dispatch(decrement())
    }
  }

  const handleIncre = ()=>{
    // dispatch(incrementByAmount(inputData))
    const formdata = Number(inputData)
    dispatch(incrementByAmount(formdata))
  }

  return (
    <>
      <button onClick={handleAdd}>+</button>
      <h1>{reduxData}</h1>
      <button onClick={handlesub}>-</button>

      <div>
        <input onChange={(e)=>setInputData(e.target.value)} type='number'></input>
      <button onClick={handleIncre}>Add</button>
      </div>
    </>
  )
}

export default App
