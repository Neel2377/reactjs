import React, { useEffect, useState } from 'react'
import Demo from './components/Demo';


const App = () => {

  const [count, setCount] = useState(0);
  const [showComp, setShowComp] = useState(0);

  const handleCount = () => {
    setCount(count + 1);
  }
  console.log(count);

  const handleShowComp = () => {
    setShowComp(true);
  }

  const handleHideComp = () => {
    setShowComp(false);
  }

  const handleToggleComp = () => {
    if (showComp) {
      setShowComp(false);
    } else {
      setShowComp(true);
    }
  }
  useEffect(() => {
    if (!showComp) {
      console.log("showComp is false");
    }
  }, [showComp]);
  return (
    <>
      <h2>React.JS: {count}</h2>
      <button onClick={handleCount}>Click Me</button>
      <button onClick={handleShowComp}>Show</button>
      <button onClick={handleHideComp}>Hide</button>
      <button onClick={handleToggleComp}>Toggle</button>

      {showComp ? <Demo></Demo> : null}
    </>
  )
}

export default App
