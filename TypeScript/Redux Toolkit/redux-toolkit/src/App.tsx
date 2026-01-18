import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, modifyByValue, type RootState, type AppDispatch } from './redux';

function App() {
  const [val, setVal] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const count = useSelector((state: RootState) => state.count);

  const incrementHandler = () => {
    dispatch(increment());
  }

  const decrementHandler = () => {
    dispatch(decrement());
  }

  const changeByValueHandler = () => {
    dispatch(modifyByValue(val));
    setVal(0);
  }

  return (
    <div>
      <h1>Toolkit</h1>
      <h2>Count: {count}</h2>

      <button onClick={incrementHandler}>+</button>
      <button onClick={decrementHandler}>-</button>
      
      <input 
        type="number"
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
      />
      <button onClick={changeByValueHandler}>Add</button>
    </div>
  )
}

export default App
